import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Dashboard",
};

interface ProfileRow {
  id: number;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  dob: string;
  address_line1: string;
  city: string;
  state: string;
  postal_code: string;
  ssn_last4: string;
}

interface ApplicationRow {
  id: number;
  requested_amount: number;
  status: string;
  created_at: string;
}

function maskWord(value: string): string {
  return `${value.slice(0, 1)}${"•".repeat(Math.min(Math.max(value.length - 1, 3), 8))}`;
}

function maskEmail(email: string): string {
  const [localPart, domain] = email.split("@");
  return `${maskWord(localPart)}@${domain}`;
}

function formatStatus(status: string): string {
  const formatted = status.replaceAll("_", " ");
  return `${formatted.slice(0, 1).toUpperCase()}${formatted.slice(1)}`;
}

export default async function DashboardPage() {
  const session = await getSession();

  if (!session.userId) {
    redirect("/login");
  }

  const db = getDb();
  const profile = db
    .prepare(
      `SELECT id, email, phone_number, first_name, last_name, dob,
       address_line1, city, state, postal_code, ssn_last4
       FROM users WHERE id = ?`,
    )
    .get(session.userId) as ProfileRow | undefined;

  if (!profile) {
    redirect("/login");
  }

  const application = db
    .prepare(
      `SELECT id, requested_amount, status, created_at
       FROM applications WHERE user_id = ?
       ORDER BY created_at DESC, id DESC LIMIT 1`,
    )
    .get(session.userId) as ApplicationRow | undefined;

  const requestedAmount = application
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(application.requested_amount / 100)
    : null;

  return (
    <div className="dashboard">
      <div className="dashboard__topline">
        <div>
          <p className="eyebrow">Your account</p>
          <h1>Welcome back.</h1>
          <p className="dashboard__subtitle">
            Here is the latest on your Lasagna Lending application.
          </p>
        </div>
        <form action="/api/auth/logout" method="post">
          <button className="button button--secondary" type="submit">
            Sign Out
          </button>
        </form>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-card dashboard-card--loan" aria-labelledby="loan-heading">
          <div className="card-heading-row">
            <div>
              <p className="eyebrow">Loan application</p>
              <h2 id="loan-heading">Your request</h2>
            </div>
            {application && (
              <span className="status-badge">
                <span className="status-badge__dot" aria-hidden="true" />
                {formatStatus(application.status)}
              </span>
            )}
          </div>

          {application ? (
            <>
              <div className="loan-amount">
                <span>Requested amount</span>
                <strong>{requestedAmount}</strong>
              </div>
              <div className="application-meta">
                <span>Application number</span>
                <strong>LL-{String(application.id).padStart(6, "0")}</strong>
              </div>
              <p className="status-copy">
                Check back here for the latest status of your application.
              </p>
            </>
          ) : (
            <p>No loan application was found for this account.</p>
          )}
        </section>

        <section className="dashboard-card" aria-labelledby="profile-heading">
          <div className="card-heading-row">
            <div>
              <p className="eyebrow">Private details</p>
              <h2 id="profile-heading">Your profile</h2>
            </div>
            <span className="protected-label">Masked</span>
          </div>
          <dl className="profile-list">
            <div>
              <dt>Name</dt>
              <dd>{maskWord(profile.first_name)} {maskWord(profile.last_name)}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{maskEmail(profile.email)}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>••• ••• {profile.phone_number.slice(-4)}</dd>
            </div>
            <div>
              <dt>Date of birth</dt>
              <dd>••/••/{profile.dob.slice(0, 4)}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                ••••••••, {profile.city}, {profile.state} •••••
              </dd>
            </div>
            <div>
              <dt>Social Security number</dt>
              <dd>•••-••-{profile.ssn_last4}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
