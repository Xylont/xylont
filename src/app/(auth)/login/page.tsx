import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
        Welcome back
      </h1>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Sign in to your Xylont account.
      </p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}
