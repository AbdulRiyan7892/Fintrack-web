import { useEffect, useState } from "react";
import { Lock, X } from "lucide-react";
import Button from "../ui/Button";

function ConfirmPasswordModal({
  open,
  title,
  description,
  confirmLabel = "Confirm Delete",
  onClose,
  onConfirm,
  loading = false,
}) {
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!open) {
      setPassword("");
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !loading) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, loading, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password) return;
    onConfirm(password);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-pwd-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xl">
        <div className="flex items-start justify-between border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--negative-soft)] text-[var(--negative)]">
              <Lock size={16} />
            </div>
            <div>
              <h2 id="confirm-pwd-title" className="text-sm font-semibold text-[var(--text)]">
                {title}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)]"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label
              htmlFor="confirm-action-password"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Confirm with your password
            </label>
            <input
              id="confirm-action-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your account password"
              autoFocus
              required
              className="kite-input"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="secondary" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="danger" loading={loading} disabled={!password}>
              {loading ? "Processing..." : confirmLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ConfirmPasswordModal;
