export default function Chip({ label }: { label: string }) {
  return (
    <span
      className="inline-block text-[11px] font-medium px-[10px] py-[3px] rounded-full text-accent-light"
      style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}
    >
      {label}
    </span>
  );
}
