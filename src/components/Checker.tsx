export function Checker({ a = "#FF5B14", b = "#F7EFE2", size = 36, height = 72, move = true }: { a?: string; b?: string; size?: number; height?: number; move?: boolean }) {
  const style = {
    height,
    backgroundImage: `conic-gradient(${a} 25%, ${b} 0 50%, ${a} 0 75%, ${b} 0)`,
    backgroundSize: `${size * 2}px ${size * 2}px`,
    ["--s" as string]: `${size * 2}px`,
  } as React.CSSProperties;
  return <div aria-hidden className={move ? "checker move" : "checker"} style={style} />;
}
