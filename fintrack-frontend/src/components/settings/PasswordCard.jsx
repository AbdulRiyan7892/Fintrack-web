import { useState } from "react";
import toast from "react-hot-toast";
import Card from "../ui/Card";
import Button from "../ui/Button";

function PasswordCard({ onSave }) {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (form.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    try {
      setSaving(true);
      const ok = await onSave({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      if (ok) {
        setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">Change Password</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Use a strong password of at least 6 characters to keep your account safe.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="current-password"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Current Password
          </label>
          <input
            id="current-password"
            type="password"
            placeholder="Current password"
            className="kite-input"
            value={form.currentPassword}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, currentPassword: e.target.value }))
            }
            autoComplete="current-password"
            required
          />
        </div>

        <div>
          <label
            htmlFor="new-password"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            New Password
          </label>
          <input
            id="new-password"
            type="password"
            placeholder="Min. 6 characters"
            className="kite-input"
            value={form.newPassword}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, newPassword: e.target.value }))
            }
            autoComplete="new-password"
            required
          />
        </div>

        <div>
          <label
            htmlFor="confirm-password"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Confirm Password
          </label>
          <input
            id="confirm-password"
            type="password"
            placeholder="Re-enter password"
            className="kite-input"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
            }
            autoComplete="new-password"
            required
          />
        </div>

        <div className="sm:col-span-3">
          <Button type="submit" loading={saving}>
            Update Password
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default PasswordCard;
