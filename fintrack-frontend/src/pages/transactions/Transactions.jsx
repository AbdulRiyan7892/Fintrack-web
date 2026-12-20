import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import PageHeader from "../../components/ui/PageHeader";
import TransactionFilter from "../../components/transactions/TransactionFilter";
import TransactionTable from "../../components/transactions/TransactionTable";
import TransactionCard from "../../components/transactions/TransactionCard";
import TransactionModal from "../../components/transactions/TransactionModal";

import { getTransactions, deleteTransaction } from "../../api/transactionApi";
import { useAuth } from "../../context/AuthContext";
import { useTransactions } from "../../context/TransactionContext";
import { formatCurrency, formatDate } from "../../utils/formatters";

function Transactions() {
  const { currency } = useAuth();
  const { refreshKey, refreshTransactions } = useTransactions();
  const [searchParams, setSearchParams] = useSearchParams();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [openModal, setOpenModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [defaultType, setDefaultType] = useState("EXPENSE");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  useEffect(() => {
    const action = searchParams.get("new");
    if (action === "income") {
      setSelectedTransaction(null);
      setDefaultType("INCOME");
      setOpenModal(true);
      setSearchParams({}, { replace: true });
    } else if (action === "expense" || action === "true") {
      setSelectedTransaction(null);
      setDefaultType("EXPENSE");
      setOpenModal(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const loadTransactions = useCallback(async (pageNum = 0, append = false) => {
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);

      const response = await getTransactions(pageNum, 100);
      const pageData = response.data?.data;
      const items = pageData?.content ?? [];
      setTransactions((prev) => (append ? [...prev, ...items] : items));
      setPage(pageNum);
      setHasMore(!pageData?.last && items.length > 0);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadTransactions(0, false);
  }, [loadTransactions, refreshKey]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction permanently?")) return;
    try {
      await deleteTransaction(id);
      toast.success("Transaction deleted");
      refreshTransactions();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const filteredTransactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchesSearch =
        !q ||
        tx.title?.toLowerCase().includes(q) ||
        tx.category?.toLowerCase().includes(q) ||
        tx.paymentMethod?.toLowerCase().includes(q) ||
        tx.paymentMethod?.replaceAll("_", " ").toLowerCase().includes(q) ||
        tx.type?.toLowerCase().includes(q) ||
        tx.description?.toLowerCase().includes(q) ||
        String(tx.amount ?? "").includes(q) ||
        String(tx.transactionDate ?? "").includes(q) ||
        formatDate(tx.transactionDate).toLowerCase().includes(q);

      const matchesCategory = !categoryFilter || tx.category === categoryFilter;
      const matchesType = !typeFilter || tx.type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [transactions, search, categoryFilter, typeFilter]);

  const summary = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const tx of filteredTransactions) {
      const amt = Number(tx.amount ?? 0);
      if (tx.type === "INCOME") income += amt;
      else expense += amt;
    }
    return { income, expense, net: income - expense };
  }, [filteredTransactions]);

  const handleEdit = (tx) => {
    setSelectedTransaction(tx);
    setOpenModal(true);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Transactions"
        subtitle="Track, search, edit, and organize your income and expenses."
      >
        <Button
          onClick={() => {
            setSelectedTransaction(null);
            setDefaultType("EXPENSE");
            setOpenModal(true);
          }}
        >
          <Plus size={15} />
          Add Transaction
        </Button>
      </PageHeader>

      {/* Summary Bar */}
      <div className="grid gap-3 sm:grid-cols-4">
        <Card className="py-3.5 px-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Entries
          </p>
          <p className="num mt-0.5 text-lg font-semibold text-[var(--text)]">
            {filteredTransactions.length}
          </p>
        </Card>
        <Card className="py-3.5 px-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Total Income
          </p>
          <p className="num mt-0.5 text-lg font-semibold text-[var(--positive)]">
            {formatCurrency(summary.income, currency)}
          </p>
        </Card>
        <Card className="py-3.5 px-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Total Expense
          </p>
          <p className="num mt-0.5 text-lg font-semibold text-[var(--negative)]">
            {formatCurrency(summary.expense, currency)}
          </p>
        </Card>
        <Card className="py-3.5 px-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Net Cash Flow
          </p>
          <p
            className={`num mt-0.5 text-lg font-semibold ${
              summary.net >= 0 ? "text-[var(--accent)]" : "text-[var(--negative)]"
            }`}
          >
            {formatCurrency(summary.net, currency)}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <TransactionFilter
          search={search}
          setSearch={setSearch}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
        />
      </Card>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : filteredTransactions.length === 0 ? (
        <Card className="py-14 text-center">
          <h2 className="text-base font-semibold text-[var(--text)]">
            No transactions found
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {transactions.length === 0
              ? "Start by adding your first income or expense entry."
              : "Try adjusting your search or filter criteria."}
          </p>
          {transactions.length === 0 && (
            <Button
              size="sm"
              className="mt-4"
              onClick={() => {
                setSelectedTransaction(null);
                setDefaultType("EXPENSE");
                setOpenModal(true);
              }}
            >
              <Plus size={14} /> Add Transaction
            </Button>
          )}
        </Card>
      ) : (
        <>
          <Card padding={false} className="hidden overflow-hidden lg:block">
            <TransactionTable
              transactions={filteredTransactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Card>

          <div className="grid gap-3 lg:hidden">
            {filteredTransactions.map((tx) => (
              <TransactionCard
                key={tx.id}
                transaction={tx}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button
                variant="secondary"
                loading={loadingMore}
                onClick={() => loadTransactions(page + 1, true)}
              >
                Load more transactions
              </Button>
            </div>
          )}
        </>
      )}

      {/* Mobile Floating Add Button */}
      <button
        type="button"
        aria-label="Add transaction"
        onClick={() => {
          setSelectedTransaction(null);
          setDefaultType("EXPENSE");
          setOpenModal(true);
        }}
        className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)] text-white shadow-lg transition-transform hover:scale-105 lg:hidden"
      >
        <Plus size={22} />
      </button>

      <TransactionModal
        open={openModal}
        transaction={selectedTransaction}
        defaultType={defaultType}
        onClose={() => {
          setOpenModal(false);
          setSelectedTransaction(null);
        }}
        onSuccess={() => {
          setOpenModal(false);
          setSelectedTransaction(null);
          refreshTransactions();
        }}
      />
    </div>
  );
}

export default Transactions;
