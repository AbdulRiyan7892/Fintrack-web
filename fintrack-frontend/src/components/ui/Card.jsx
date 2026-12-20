export default function Card({ children, className = "", padding = true }) {
  return (
    <div
      className={`
        rounded-lg border border-[var(--border)] bg-[var(--surface)]
        ${padding ? "p-5" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
