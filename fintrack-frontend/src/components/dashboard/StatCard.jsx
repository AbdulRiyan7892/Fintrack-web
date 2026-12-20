import Card from "../ui/Card";

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  valueClass = "text-[var(--text)]",
  iconBg = "bg-[var(--surface-subtle)] text-[var(--text-secondary)]",
}) {
  return (
    <Card className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
          {title}
        </span>
        {icon && (
          <div className={`flex h-7 w-7 items-center justify-center rounded-md ${iconBg}`}>
            {icon}
          </div>
        )}
      </div>

      <div>
        <div className={`num text-2xl font-semibold tracking-tight ${valueClass}`}>
          {value}
        </div>
        {subtitle && (
          <p className="mt-1 text-xs text-[var(--text-muted)]">{subtitle}</p>
        )}
      </div>
    </Card>
  );
}
