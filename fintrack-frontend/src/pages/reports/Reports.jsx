import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import ReportSummary from "../../components/reports/ReportSummary";
import ReportActions from "../../components/reports/ReportActions";

import {
  downloadPdf,
  downloadExcel,
  emailReport,
  getMonthlyReport,
} from "../../api/reportApi";
import { useTransactions } from "../../context/TransactionContext";
import { MONTHS, getYearOptions } from "../../utils/formatters";

function triggerBlobDownload(blobData, filename, mimeType) {
  const blob = new Blob([blobData], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

function Reports() {
  const { refreshKey } = useTransactions();
  const currentDate = new Date();
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [year, setYear] = useState(currentDate.getFullYear());
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState("");

  const loadReport = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getMonthlyReport(month, year);
      setReport(response.data?.data ?? null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load report");
      setReport(null);
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    loadReport();
  }, [loadReport, refreshKey]);

  const handlePdf = async () => {
    try {
      setBusyAction("pdf");
      const response = await downloadPdf(month, year);
      triggerBlobDownload(
        response.data,
        `FinTrack-Report-${month}-${year}.pdf`,
        "application/pdf"
      );
      toast.success("PDF downloaded");
    } catch (error) {
      console.error(error);
      toast.error("PDF download failed");
    } finally {
      setBusyAction("");
    }
  };

  const handleExcel = async () => {
    try {
      setBusyAction("excel");
      const response = await downloadExcel(month, year);
      triggerBlobDownload(
        response.data,
        `FinTrack-Report-${month}-${year}.xlsx`,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      toast.success("Excel downloaded");
    } catch (error) {
      console.error(error);
      toast.error("Excel download failed");
    } finally {
      setBusyAction("");
    }
  };

  const handleEmail = async () => {
    try {
      setBusyAction("email");
      const response = await emailReport(month, year);
      toast.success(response.data?.message || "Report emailed successfully.");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Email failed. Check server SMTP settings."
      );
    } finally {
      setBusyAction("");
    }
  };

  const handleShare = async () => {
    try {
      setBusyAction("share");
      const response = await downloadPdf(month, year);
      const filename = `FinTrack-Report-${month}-${year}.pdf`;
      const file = new File([response.data], filename, { type: "application/pdf" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `FinTrack Report (${month}/${year})`,
          text: `My monthly financial report for ${month}/${year}.`,
          files: [file],
        });
        toast.success("Report shared");
      } else {
        triggerBlobDownload(response.data, filename, "application/pdf");
        toast.success("Direct sharing not supported here — PDF downloaded instead.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        console.error(error);
        toast.error("Share failed");
      }
    } finally {
      setBusyAction("");
    }
  };

  const monthLabel = MONTHS.find((m) => m.value === month)?.label || month;
  const savings = Number(report?.totalSavings ?? 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Analyze, export, email, and share your monthly statements."
      >
        <div className="flex items-center gap-2">
          <select
            aria-label="Select report month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="kite-input w-auto min-w-[130px]"
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Select report year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="kite-input w-auto min-w-[92px]"
          >
            {getYearOptions().map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </PageHeader>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : (
        <>
          <ReportSummary report={report} />

          <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[var(--text)]">
                Cash Flow Status — {monthLabel} {year}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {report?.transactions?.length ?? 0} transaction
                {(report?.transactions?.length ?? 0) === 1 ? "" : "s"} included in this statement
              </p>
            </div>

            <span
              className={`inline-flex w-fit items-center rounded px-3 py-1 text-xs font-semibold ${
                savings >= 0
                  ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                  : "bg-[var(--negative-soft)] text-[var(--negative)]"
              }`}
            >
              {savings >= 0 ? "Positive Cash Flow" : "Negative Cash Flow"}
            </span>
          </Card>

          <ReportActions
            onPdf={handlePdf}
            onExcel={handleExcel}
            onEmail={handleEmail}
            onShare={handleShare}
            busyAction={busyAction}
          />
        </>
      )}
    </div>
  );
}

export default Reports;
