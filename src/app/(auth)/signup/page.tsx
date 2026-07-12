import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
        Create an account
      </h1>
      <p className="mt-2 text-[var(--color-text-muted)]">
        Join the Xylont early access programme.
      </p>
      <div className="mt-6">
        <SignupForm />
      </div>
    </div>
  );
}
