import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";

function EmailPreferenceCard({ frequency, setFrequency, onSave }) {
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);
      await onSave();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          Email Report Preferences
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Receive automatic PDF &amp; Excel financial statements by email.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1 sm:max-w-xs">
          <label
            htmlFor="email-frequency"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Report Frequency
          </label>
          <select
            id="email-frequency"
            className="kite-input"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="NONE">Disabled</option>
            <option value="DAILY">Daily</option>
            <option value="WEEKLY">Weekly</option>
            <option value="MONTHLY">Monthly (recommended)</option>
          </select>
        </div>

        <Button onClick={handleSave} loading={saving}>
          Save Preferences
        </Button>
      </div>
    </Card>
  );
}

export default EmailPreferenceCard;
