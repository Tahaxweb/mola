"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const filters = ["Hepsi", "Meyvemsi", "Çikolatalı", "Hafif", "Tok"] as const;

export function Shop() {
  const [f, setF] = useState<(typeof filters)[number]>("Hepsi");
  const list = products.filter((p) => f === "Hepsi" || p.tags.includes(f));
  return (
    <>
      <div className="filters" role="tablist">
        {filters.map((x) => (
          <button key={x} className={x === f ? "on" : ""} onClick={() => setF(x)}>{x}</button>
        ))}
      </div>
      <div className="grid4">{list.map((p, i) => <div key={f + p.slug} className="stagger" style={{ animationDelay: `${i * 90}ms` }}><ProductCard p={p} /></div>)}</div>
    </>
  );
}
