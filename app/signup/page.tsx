import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Apply",
};

export default function SignupPage() {
  return (
    <div className="auth-layout">
      <section className="auth-intro">
        <p className="eyebrow">Personal loans, made simple</p>
        <h1>A little extra<br />for your next layer.</h1>
        <p className="auth-intro__copy">
          Tell us about yourself and your loan request. You can check your
          application status here whenever you need to.
        </p>
        <div className="auth-intro__note">
          <span className="note-icon" aria-hidden="true">01</span>
          <p>One application. One secure account. Your status at a glance.</p>
        </div>
      </section>
      <section className="form-card" aria-labelledby="signup-heading">
        <div className="form-card__heading">
          <p className="eyebrow">Get started</p>
          <h2 id="signup-heading">Create your account</h2>
          <p>All fields are required.</p>
        </div>
        <SignupForm />
        <p className="form-switch">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </section>
    </div>
  );
}
