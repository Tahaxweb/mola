"use client";

import { useEffect, useState } from "react";

// Lansman indirimi her hafta Pazar günü 23:59:59'da biter.
function nextDeadline(now: Date) {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  if (d.getTime() <= now.getTime()) d.setDate(d.getDate() + 7);
  return d.getTime();
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, nextDeadline(new Date()) - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = left === null ? 0 : Math.floor(left / 1000);
  const parts = [
    { v: Math.floor(s / 86400), l: "gün" },
    { v: Math.floor((s % 86400) / 3600), l: "saat" },
    { v: Math.floor((s % 3600) / 60), l: "dakika" },
    { v: s % 60, l: "saniye" },
  ];
  return (
    <div className="timer" role="timer" aria-label="İndirimin bitmesine kalan süre">
      <div className="timer-copy">
        <b>Lansman indirimi bitiyor</b>
        <span>Kod <em>ILKMOLA</em> ile ilk siparişte %10 indirim</span>
      </div>
      <div className="timer-digits" suppressHydrationWarning>
        {parts.map((p, i) => (
          <div key={p.l} className="digit">
            <b key={p.v}>{left === null ? "--" : pad(p.v)}</b>
            <span>{p.l}</span>
            {i < 3 && <i>:</i>}
          </div>
        ))}
      </div>
      <a href="#kahveler" className="timer-cta">Fırsatı Yakala <i className="ri-arrow-right-line" /></a>
    </div>
  );
}
