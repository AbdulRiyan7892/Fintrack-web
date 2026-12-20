import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Card from "../ui/Card";
import Button from "../ui/Button";

function ProfileCard({ user, onSave }) {
  const [form, setForm] = useState({ name: "", currency: "INR" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        currency: user.currency || "INR",
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    try {
      setSaving(true);
      await onSave({ name: form.name.trim(), currency: form.currency });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">Profile</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Update your display name and preferred currency.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="profile-name"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Full Name
          </label>
          <input
            id="profile-name"
            className="kite-input"
            value={form.name}
            placeholder="Your name"
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>

        <div>
          <label
            htmlFor="profile-currency"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Currency
          </label>
          <select
            id="profile-currency"
            className="kite-input"
            value={form.currency}
            onChange={(e) => setForm((prev) => ({ ...prev, currency: e.target.value }))}
          >
            <option value="INR">INR (₹) — Indian Rupee</option>
            <option value="USD">USD ($) — US Dollar</option>
            <option value="EUR">EUR (€) — Euro</option>
            <option value="GBP">GBP (£) — British Pound</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="profile-email"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <input
            id="profile-email"
            disabled
            className="kite-input"
            value={user?.email || ""}
          />
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" loading={saving}>
            Save Profile
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default ProfileCard;
