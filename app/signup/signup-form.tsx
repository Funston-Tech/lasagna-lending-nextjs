"use client";

import { useActionState } from "react";
import { signupAction } from "./actions";
import { initialFormState } from "@/lib/validation";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(
    signupAction,
    initialFormState,
  );

  return (
    <form className="stacked-form" action={formAction} autoComplete="off">
      {state.message && (
        <p className="form-error-summary" role="alert">
          {state.message}
        </p>
      )}

      <fieldset>
        <legend>About you</legend>
        <div className="form-grid">
          <div className="form-field form-field--full">
            <label htmlFor="phone_number">Phone number</label>
            <input
              id="phone_number"
              name="phone_number"
              type="tel"
              inputMode="tel"
              autoComplete="off"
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
            <label htmlFor="first_name">First name</label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              autoComplete="off"
              maxLength={80}
              required
              aria-invalid={Boolean(state.errors.first_name) || undefined}
              aria-describedby={
                state.errors.first_name ? "first_name-error" : undefined
              }
            />
            {state.errors.first_name && (
              <p className="field-error" id="first_name-error">
                {state.errors.first_name}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="last_name">Last name</label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              autoComplete="off"
              maxLength={80}
              required
              aria-invalid={Boolean(state.errors.last_name) || undefined}
              aria-describedby={
                state.errors.last_name ? "last_name-error" : undefined
              }
            />
            {state.errors.last_name && (
              <p className="field-error" id="last_name-error">
                {state.errors.last_name}
              </p>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="dob">Date of birth</label>
            <input
              id="dob"
              name="dob"
              type="date"
              autoComplete="off"
              required
              aria-invalid={Boolean(state.errors.dob) || undefined}
              aria-describedby={state.errors.dob ? "dob-error" : undefined}
            />
            {state.errors.dob && (
              <p className="field-error" id="dob-error">
                {state.errors.dob}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Home address</legend>
        <div className="form-grid">
          <div className="form-field form-field--full">
            <label htmlFor="address_line1">Street address</label>
            <input
              id="address_line1"
              name="address_line1"
              type="text"
              autoComplete="off"
              maxLength={160}
              required
              aria-invalid={Boolean(state.errors.address_line1) || undefined}
              aria-describedby={
                state.errors.address_line1 ? "address_line1-error" : undefined
              }
            />
            {state.errors.address_line1 && (
              <p className="field-error" id="address_line1-error">
                {state.errors.address_line1}
              </p>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="off"
              maxLength={100}
              required
              aria-invalid={Boolean(state.errors.city) || undefined}
              aria-describedby={state.errors.city ? "city-error" : undefined}
            />
            {state.errors.city && (
              <p className="field-error" id="city-error">
                {state.errors.city}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="state">State</label>
            <input
              id="state"
              name="state"
              type="text"
              autoComplete="off"
              maxLength={2}
              required
              aria-invalid={Boolean(state.errors.state) || undefined}
              aria-describedby={state.errors.state ? "state-error" : undefined}
            />
            {state.errors.state && (
              <p className="field-error" id="state-error">
                {state.errors.state}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="postal_code">ZIP code</label>
            <input
              id="postal_code"
              name="postal_code"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={10}
              required
              aria-invalid={Boolean(state.errors.postal_code) || undefined}
              aria-describedby={
                state.errors.postal_code ? "postal_code-error" : undefined
              }
            />
            {state.errors.postal_code && (
              <p className="field-error" id="postal_code-error">
                {state.errors.postal_code}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend>Account and loan</legend>
        <div className="form-grid">
          <div className="form-field form-field--full">
            <label htmlFor="ssn">Full Social Security number</label>
            <input
              id="ssn"
              name="ssn"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={11}
              required
              aria-invalid={Boolean(state.errors.ssn) || undefined}
              aria-describedby={
                state.errors.ssn ? "ssn-hint ssn-error" : "ssn-hint"
              }
            />
            <p className="field-hint" id="ssn-hint">
              Only the last four digits are stored.
            </p>
            {state.errors.ssn && (
              <p className="field-error" id="ssn-error">
                {state.errors.ssn}
              </p>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="off"
              maxLength={254}
              required
              aria-invalid={Boolean(state.errors.email) || undefined}
              aria-describedby={state.errors.email ? "email-error" : undefined}
            />
            {state.errors.email && (
              <p className="field-error" id="email-error">
                {state.errors.email}
              </p>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={128}
              required
              aria-invalid={Boolean(state.errors.password) || undefined}
              aria-describedby={
                state.errors.password ? "password-hint password-error" : "password-hint"
              }
            />
            <p className="field-hint" id="password-hint">
              Use 8 to 128 characters.
            </p>
            {state.errors.password && (
              <p className="field-error" id="password-error">
                {state.errors.password}
              </p>
            )}
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="requested_amount">Requested loan amount (USD)</label>
            <div className="currency-input">
              <span aria-hidden="true">$</span>
              <input
                id="requested_amount"
                name="requested_amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={14}
                required
                aria-invalid={Boolean(state.errors.requested_amount) || undefined}
                aria-describedby={
                  state.errors.requested_amount
                    ? "requested_amount-error"
                    : undefined
                }
              />
            </div>
            {state.errors.requested_amount && (
              <p className="field-error" id="requested_amount-error">
                {state.errors.requested_amount}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <button className="button button--primary button--full" type="submit" disabled={pending}>
        {pending ? "Creating your account…" : "Submit application"}
      </button>
    </form>
  );
}
