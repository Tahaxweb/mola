"use client";

import Link from "next/link";
import { useState } from "react";
import { methods } from "@/lib/products";

export function MethodCloud() {
  const [i, setI] = useState(0);
  const m = methods[i];
  return (
    <div className="cloud">
      <div className="words" role="tablist">
        {methods.map((x, k) => (
          <button key={x.name} role="tab" aria-selected={k === i} className={`w w${k} ${k === i ? "on" : ""}`} onClick={() => setI(k)}>{x.name}</button>
        ))}
      </div>
      <div className="recipe-card" key={m.name}>
        <span className="eyebrow">Tarif · {m.name}</span>
        <p className="dose">{m.dose}</p>
        <b className="big-time">{m.time}</b>
        <p>{m.tip}</p>
        <Link href={`/urun/${m.pick}`} className="link-arrow">Bu tarife uygun kahve <i className="ri-arrow-right-line" /></Link>
      </div>
    </div>
  );
}
