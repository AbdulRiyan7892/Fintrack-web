import { Loader2 } from "lucide-react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  loading = false,
  disabled = false,
  ...props
}) {
  const styles = {
    primary:
      "bg-[var(--brand)] text-white border border-[var(--brand)] hover:bg-[var(--brand-hover)] hover:border-[var(--brand-hover)]",
    accent:
      "bg-[var(--accent)] text-white border border-[var(--accent)] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)]",
    secondary:
      "bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)]",
    ghost:
      "bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]",
    danger:
      "bg-[var(--negative)] text-white border border-[var(--negative)] hover:opacity-90",
    dangerOutline:
      "bg-transparent text-[var(--negative)] border border-[var(--negative)]/40 hover:bg-[var(--negative-soft)]",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-9.5 px-4 text-sm gap-2",
    lg: "h-10.5 px-5 text-sm gap-2",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center rounded-md font-medium whitespace-nowrap
        transition-colors duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes[size] || sizes.md}
        ${styles[variant] || styles.primary}
        ${className}
      `}
      {...props}
    >
      {loading && <Loader2 size={15} className="animate-spin shrink-0" />}
      {children}
    </button>
  );
}
