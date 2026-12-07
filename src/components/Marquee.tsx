export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${dark ? "dark" : ""}`} aria-hidden>
      <div className="track">
        {row.map((t, i) => (
          <span key={i}>{t}<i /></span>
        ))}
      </div>
    </div>
  );
}
