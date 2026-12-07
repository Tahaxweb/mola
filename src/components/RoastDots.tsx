export function RoastDots({ level }: { level: number }) {
  return (
    <span className="roast" aria-label={`Kavurma ${level}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={i <= level ? "on" : ""} />
      ))}
    </span>
  );
}
