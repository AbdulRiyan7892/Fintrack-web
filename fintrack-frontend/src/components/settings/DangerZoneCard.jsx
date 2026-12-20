import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Trash2, UserX } from "lucide-react";
import toast from "react-hot-toast";

import Card from "../ui/Card";
import Button from "../ui/Button";
import ConfirmPasswordModal from "./ConfirmPasswordModal";

import {
  deleteTransactionsByRange,
  deleteAllTransactions,
} from "../../api/transactionApi";
import { deleteAccount } from "../../api/userApi";
import { useTransactions } from "../../context/TransactionContext";
import { useAuth } from "../../context/AuthContext";

function DangerZoneCard() {
  const { refreshTransactions } = useTransactions();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [actionType, setActionType] = useState("");
  const [loading, setLoading] = useState(false);

  const openRangeDelete = () => {
    if (!fromDate || !toDate) {
      toast.error("Please select both start and end dates.");
      return;
    }
    if (fromDate > toDate) {
      toast.error("'From' date cannot be after 'To' date.");
      return;
    }
    setActionType("range");
    setModalOpen(true);
  };

  const openDeleteAll = () => {
    setActionType("all");
    setModalOpen(true);
  };

  const openDeleteAccount = () => {
    setActionType("account");
    setModalOpen(true);
  };

  const handleConfirm = async (password) => {
    try {
      setLoading(true);
      if (actionType === "range") {
        const res = await deleteTransactionsByRange({ fromDate, toDate, password });
        toast.success(res.data?.message || "Transactions deleted");
        setFromDate("");
        setToDate("");
        refreshTransactions();
      } else if (actionType === "all") {
        const res = await deleteAllTransactions(password);
        toast.success(res.data?.message || "All transactions deleted");
        refreshTransactions();
      } else if (actionType === "account") {
        await deleteAccount(password);
        toast.success("Account permanently deleted");
        logout();
        navigate("/login", { replace: true });
        return;
      }
      setModalOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed. Check your password.");
    } finally {
      setLoading(false);
    }
  };

  const modalCopy = {
    range: {
      title: "Delete Transactions by Date",
      desc: `Permanently delete all transactions from ${fromDate} to ${toDate}.`,
      label: "Delete Selected",
    },
    all: {
      title: "Delete All Transactions",
      desc: "This permanently removes every transaction in your account.",
      label: "Delete All",
    },
    account: {
      title: "Delete Account Permanently",
      desc: "Your profile, transactions, and budgets will be erased forever.",
      label: "Delete Account",
    },
  }[actionType] || { title: "", desc: "", label: "Confirm" };

  return (
    <>
      <Card className="border-[var(--negative)]/35">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--negative-soft)] text-[var(--negative)]">
            <AlertTriangle size={17} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[var(--negative)]">Danger Zone</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Irreversible actions verified by your account password.
            </p>
          </div>
        </div>

        {/* Delete by date range */}
        <div className="space-y-3 border-t border-[var(--border)] pt-4">
          <div>
            <h3 className="text-sm font-medium text-[var(--text)]">
              Delete Transactions by Date Range
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Remove all income and expense entries between two dates.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:max-w-lg">
            <div>
              <label
                htmlFor="dz-from"
                className="mb-1 block text-xs font-medium text-[var(--text-secondary)]"
              >
                From
              </label>
              <input
                id="dz-from"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="kite-input"
              />
            </div>
            <div>
              <label
                htmlFor="dz-to"
                className="mb-1 block text-xs font-medium text-[var(--text-secondary)]"
              >
                To
              </label>
              <input
                id="dz-to"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="kite-input"
              />
            </div>
          </div>

          <Button
            variant="dangerOutline"
            size="sm"
            disabled={!fromDate || !toDate}
            onClick={openRangeDelete}
          >
            <Trash2 size={14} /> Delete Selected Range
          </Button>
        </div>

        {/* Delete all transactions */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-medium text-[var(--text)]">
              Delete All Transactions
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Clear your entire transaction history while keeping your account and budgets.
            </p>
          </div>
          <Button variant="dangerOutline" size="sm" onClick={openDeleteAll}>
            <Trash2 size={14} /> Delete All
          </Button>
        </div>

        {/* Delete account */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-medium text-[var(--text)]">Delete Account</h3>
            <p className="text-xs text-[var(--text-muted)]">
              Permanently remove your FinTrack account and all associated data.
            </p>
          </div>
          <Button variant="danger" size="sm" onClick={openDeleteAccount}>
            <UserX size={14} /> Delete Account
          </Button>
        </div>
      </Card>

      <ConfirmPasswordModal
        open={modalOpen}
        loading={loading}
        title={modalCopy.title}
        description={modalCopy.desc}
        confirmLabel={modalCopy.label}
        onClose={() => {
          if (!loading) setModalOpen(false);
        }}
        onConfirm={handleConfirm}
      />
    </>
  );
}

export default DangerZoneCard;
