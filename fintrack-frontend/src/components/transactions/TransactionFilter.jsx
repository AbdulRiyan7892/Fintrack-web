import { Search, X } from "lucide-react";
import { ALL_CATEGORIES, humanizeLabel } from "../../utils/formatters";

function TransactionFilter({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  typeFilter,
  setTypeFilter,
}) {
  const hasFilters = Boolean(search || categoryFilter || typeFilter);

  const handleClear = () => {
    setSearch("");
    setCategoryFilter("");
    setTypeFilter("");
  };

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          aria-label="Search transactions"
          placeholder="Search title, category, payment, date, amount, or notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="kite-input pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="kite-input min-w-[155px]"
        >
          <option value="">All Categories</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {humanizeLabel(cat)}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by type"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="kite-input min-w-[130px]"
        >
          <option value="">All Types</option>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
          >
            <X size={13} /> Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default TransactionFilter;
