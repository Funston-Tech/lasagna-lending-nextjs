"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";
import { initialFormState } from "@/lib/validation";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialFormState,
  );

  return (
    <form className="stacked-form" action={formAction}>
      {state.message && (
        <p className="form-error-summary" role="alert">
          {state.message}
        </p>
      )}

      <div className="form-field">
        <label htmlFor="phone_number">Phone number</label>
        <input
          id="phone_number"
          name="phone_number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={25}
          required
          aria-invalid={Boolean(state.errors.phone_number) || undefined}
          aria-describedby={
            state.errors.phone_number ? "phone_number-error" : undefined
          }
        />
        {state.errors.phone_number && (
          <p className="field-error" id="phone_number-error">
            {state.errors.phone_number}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={128}
          required
          aria-invalid={Boolean(state.errors.password) || undefined}
          aria-describedby={state.errors.password ? "password-error" : undefined}
        />
        {state.errors.password && (
          <p className="field-error" id="password-error">
            {state.errors.password}
          </p>
        )}
      </div>

      <button className="button button--primary button--full" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
