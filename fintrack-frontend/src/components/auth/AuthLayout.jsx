import { BarChart3, ShieldCheck, Wallet } from "lucide-react";
import Logo from "../common/Logo";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-5 py-10 lg:flex-row lg:items-center lg:gap-16">
        {/* Left brand panel */}
        <div className="mb-8 hidden lg:mb-0 lg:block lg:w-1/2">
          <Logo />

          <h1 className="mt-8 text-3xl font-semibold leading-snug tracking-tight text-[var(--text)]">
            Simple, clutter-free personal finance tracking.
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Monitor income, expenses, budgets, and monthly cash flow in one clean
            workspace built for clarity and speed.
          </p>

          <div className="mt-8 space-y-4 border-t border-[var(--border)] pt-6">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--brand-soft)] text-[var(--brand)]">
                <Wallet size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text)]">
                  Smart Budgets & Limits
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Track monthly category spending with real-time progress alerts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                <BarChart3 size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text)]">
                  Analytics & Exportable Reports
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Yearly trends, category breakdowns, PDF, Excel, and email exports.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--positive-soft)] text-[var(--positive)]">
                <ShieldCheck size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--text)]">
                  Cloud-Synced & Secure
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Protected with JWT authentication and password-verified actions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="w-full max-w-md mx-auto lg:mx-0">
          <div className="mb-6 flex justify-center lg:hidden">
            <Logo />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
