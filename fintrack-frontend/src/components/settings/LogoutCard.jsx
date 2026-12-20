import { LogOut } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

function LogoutCard({ onLogout }) {
  return (
    <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-sm font-semibold text-[var(--text)]">Session</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Sign out from this browser session.
        </p>
      </div>
      <Button variant="secondary" onClick={onLogout}>
        <LogOut size={15} /> Sign Out
      </Button>
    </Card>
  );
}

export default LogoutCard;
