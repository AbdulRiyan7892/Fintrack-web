import { FileText, FileSpreadsheet, Mail, Share2 } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

export default function ReportActions({
  onPdf,
  onExcel,
  onEmail,
  onShare,
  busyAction = "",
}) {
  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">Export & Share</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Download your monthly statement or send it directly to your registered email.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Button
          variant="secondary"
          loading={busyAction === "pdf"}
          disabled={Boolean(busyAction)}
          onClick={onPdf}
          className="justify-center"
        >
          <FileText size={16} />
          Download PDF
        </Button>

        <Button
          variant="secondary"
          loading={busyAction === "excel"}
          disabled={Boolean(busyAction)}
          onClick={onExcel}
          className="justify-center"
        >
          <FileSpreadsheet size={16} />
          Download Excel
        </Button>

        <Button
          variant="secondary"
          loading={busyAction === "email"}
          disabled={Boolean(busyAction)}
          onClick={onEmail}
          className="justify-center"
        >
          <Mail size={16} />
          Email Report
        </Button>

        <Button
          variant="secondary"
          loading={busyAction === "share"}
          disabled={Boolean(busyAction)}
          onClick={onShare}
          className="justify-center"
        >
          <Share2 size={16} />
          Share PDF
        </Button>
      </div>
    </Card>
  );
}
