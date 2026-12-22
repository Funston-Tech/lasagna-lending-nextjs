import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <div className="narrow-layout">
      <section className="form-card" aria-labelledby="login-heading">
        <div className="form-card__heading">
          <p className="eyebrow">Welcome back</p>
          <h1 id="login-heading">Sign in to your account</h1>
          <p>Use your phone number and password to view your application.</p>
        </div>
        <LoginForm />
        <p className="form-switch">
          New to Lasagna Lending? <Link href="/signup">Create an account</Link>
        </p>
      </section>
    </div>
  );
}
