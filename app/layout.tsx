import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lasagna Lending",
    template: "%s | Lasagna Lending",
  },
  description: "Apply for a personal loan and check your application status.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-header__inner">
            <div className="brand" aria-label="Lasagna Lending">
              <span className="brand__mark" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>Lasagna Lending</span>
            </div>
          </div>
        </header>
        <main className="page-shell">{children}</main>
      </body>
    </html>
  );
}
