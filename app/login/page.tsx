import { LoginForm } from "@/components/login-form"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />

      <main className="flex flex-1 w-full items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm">
          <LoginForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
