#!/usr/bin/env node
// 텔레그램 <-> Claude Code 브릿지 (비공식 커스텀 스크립트)
// 텔레그램 봇으로 온 메시지(텍스트/사진/동영상)를 `claude -p`로 실행하고 결과를 다시 텔레그램으로 보냄.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import crypto from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env.telegram-bridge');
const PROJECT_DIR = path.join(__dirname, '..');
const MEDIA_DIR = path.join(__dirname, 'telegram-media');

if (!existsSync(MEDIA_DIR)) mkdirSync(MEDIA_DIR, { recursive: true });

function loadEnv() {
  const env = {};
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, 'utf8').split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx === -1) continue;
      env[trimmed.slice(0, idx)] = trimmed.slice(idx + 1);
    }
  }
  return env;
}

function saveEnvValue(key, value) {
  let content = existsSync(envPath) ? readFileSync(envPath, 'utf8') : '';
  const re = new RegExp(`^${key}=.*$`, 'm');
  if (re.test(content)) {
    content = content.replace(re, `${key}=${value}`);
  } else {
    content += `${content.endsWith('\n') || !content ? '' : '\n'}${key}=${value}\n`;
  }
  writeFileSync(envPath, content);
}

const saveAllowedChatId = (chatId) => saveEnvValue('ALLOWED_CHAT_ID', chatId);

const env = loadEnv();
const TOKEN = env.TELEGRAM_BOT_TOKEN;
let ALLOWED_CHAT_ID = env.ALLOWED_CHAT_ID || null;

// 텔레그램 전용 대화 세션. 이 IDE 세션과는 별개로, 텔레그램끼리는 대화가 이어지도록 세션ID를 고정해둠.
let SESSION_ID = env.TELEGRAM_SESSION_ID || null;
let sessionStarted = false; // 이번 프로세스 실행 중 --session-id로 이미 세션을 생성했는지 여부

if (!TOKEN) {
  console.error('TELEGRAM_BOT_TOKEN이 .env.telegram-bridge에 없습니다.');
  process.exit(1);
}

if (!SESSION_ID) {
  SESSION_ID = crypto.randomUUID();
  saveEnvValue('TELEGRAM_SESSION_ID', SESSION_ID);
  console.log(`[세션] 새 텔레그램 전용 세션 생성: ${SESSION_ID}`);
} else {
  console.log(`[세션] 기존 텔레그램 세션 이어감: ${SESSION_ID}`);
  sessionStarted = true; // .env에 저장돼 있던 세션은 이미 존재한다고 가정 -> 바로 resume 시도
}

const API = `https://api.telegram.org/bot${TOKEN}`;
const FILE_API = `https://api.telegram.org/file/bot${TOKEN}`;
let offset = 0;

async function sendMessage(chatId, text) {
  await fetch(`${API}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: String(text).slice(0, 4000) }),
  });
}

// file_id -> 로컬 경로로 다운로드. Bot API 자체가 20MB 초과 파일은 getFile을 거부하므로 별도 크기 제한 불필요.
async function downloadTelegramFile(fileId, updateId) {
  const infoRes = await fetch(`${API}/getFile?file_id=${fileId}`);
  const info = await infoRes.json();
  if (!info.ok) throw new Error(`getFile 실패: ${JSON.stringify(info)}`);
  const remotePath = info.result.file_path; // e.g. "photos/file_1.jpg"
  const ext = path.extname(remotePath) || '';
  const localPath = path.join(MEDIA_DIR, `${updateId}_${path.basename(remotePath, ext)}${ext}`);

  const fileRes = await fetch(`${FILE_API}/${remotePath}`);
  if (!fileRes.ok) throw new Error(`파일 다운로드 실패: HTTP ${fileRes.status}`);
  const buf = Buffer.from(await fileRes.arrayBuffer());
  writeFileSync(localPath, buf);
  return localPath;
}

function execClaude(args) {
  return new Promise((resolve, reject) => {
    execFile(
      'claude',
      args,
      { cwd: PROJECT_DIR, timeout: 5 * 60 * 1000, maxBuffer: 10 * 1024 * 1024, windowsHide: true },
      (err, stdout, stderr) => {
        if (err) reject(new Error(stderr || err.message));
        else resolve(stdout?.trim() || '(빈 응답)');
      }
    );
  });
}

async function runClaude(prompt) {
  try {
    if (!sessionStarted) {
      const out = await execClaude(['--session-id', SESSION_ID, '-p', prompt]);
      sessionStarted = true;
      return out;
    }
    return await execClaude(['--resume', SESSION_ID, '-p', prompt]);
  } catch (e) {
    if (/No conversation found/i.test(e.message)) {
      // 세션이 사라진 경우(만료 등) 새 세션으로 재생성
      SESSION_ID = crypto.randomUUID();
      saveEnvValue('TELEGRAM_SESSION_ID', SESSION_ID);
      console.log(`[세션] 기존 세션을 찾을 수 없어 새로 생성: ${SESSION_ID}`);
      try {
        const out = await execClaude(['--session-id', SESSION_ID, '-p', prompt]);
        sessionStarted = true;
        return out;
      } catch (e2) {
        return `[에러] ${e2.message}`.slice(0, 4000);
      }
    }
    return `[에러] ${e.message}`.slice(0, 4000);
  }
}

// 메시지에서 텍스트/캡션과 첨부 파일(사진 중 최고화질 1장, 동영상, 일반 문서)을 뽑아냄
async function extractContent(msg, updateId) {
  const text = msg.text || msg.caption || '';
  let filePath = null;
  let kind = null;

  if (msg.photo && msg.photo.length > 0) {
    const largest = msg.photo[msg.photo.length - 1];
    filePath = await downloadTelegramFile(largest.file_id, updateId);
    kind = 'photo';
  } else if (msg.video) {
    filePath = await downloadTelegramFile(msg.video.file_id, updateId);
    kind = 'video';
  } else if (msg.document) {
    filePath = await downloadTelegramFile(msg.document.file_id, updateId);
    kind = 'document';
  }

  return { text, filePath, kind };
}

function buildPrompt({ text, filePath, kind }) {
  if (!filePath) return text;
  const label = { photo: '사진', video: '동영상', document: '첨부 파일' }[kind] || '파일';
  return [
    `사용자가 텔레그램으로 ${label}을 보냈습니다.`,
    `로컬 파일 경로: ${filePath}`,
    text ? `함께 보낸 메시지/캡션: ${text}` : '(별도 캡션 없음)',
    '이 파일을 확인하고 사용자 요청에 응답해주세요. (동영상은 직접 재생/분석이 안 될 수 있으니, 그 경우 한계를 알려주세요.)',
  ].join('\n');
}

async function poll() {
  const res = await fetch(`${API}/getUpdates?timeout=30&offset=${offset}`);
  const data = await res.json();
  if (!data.ok) {
    console.error('getUpdates 실패:', data);
    return;
  }
  for (const update of data.result) {
    offset = update.update_id + 1;
    const msg = update.message;
    if (!msg) continue;
    const hasContent = msg.text || msg.caption || msg.photo || msg.video || msg.document;
    if (!hasContent) continue;
    const chatId = msg.chat.id;

    if (!ALLOWED_CHAT_ID) {
      console.log(`[등록] chat_id=${chatId}`);
      ALLOWED_CHAT_ID = String(chatId);
      saveAllowedChatId(ALLOWED_CHAT_ID);
      await sendMessage(chatId, `이 채팅이 등록되었습니다 (chat_id: ${chatId}). 이제부터 이 채팅에서 보낸 메시지만 처리합니다.`);
      continue;
    }

    if (String(chatId) !== String(ALLOWED_CHAT_ID)) {
      console.log(`[무시] 허용되지 않은 chat_id=${chatId}`);
      continue;
    }

    try {
      const content = await extractContent(msg, update.update_id);
      console.log(`[받음] kind=${content.kind || 'text'} text="${content.text}" file=${content.filePath || '-'}`);
      await sendMessage(chatId, '처리 중...');
      const reply = await runClaude(buildPrompt(content));
      await sendMessage(chatId, reply);
    } catch (e) {
      console.error('처리 오류:', e.message);
      await sendMessage(chatId, `[에러] ${e.message}`);
    }
  }
}

console.log(`텔레그램 브릿지 시작. PROJECT_DIR=${PROJECT_DIR}`);
if (!ALLOWED_CHAT_ID) {
  console.log('등록된 chat_id 없음 — 텔레그램에서 봇에게 아무 메시지나 보내면 자동 등록됩니다.');
} else {
  console.log(`허용된 chat_id: ${ALLOWED_CHAT_ID}`);
}

async function loop() {
  for (;;) {
    try {
      await poll();
    } catch (e) {
      console.error('폴링 오류:', e.message);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

loop();
