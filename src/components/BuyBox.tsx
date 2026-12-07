"use client";

import { useState } from "react";
import { Product, grinds, Grind, tl } from "@/lib/products";
import { useCart } from "./CartProvider";

export function BuyBox({ p }: { p: Product }) {
  const { add } = useCart();
  const [grind, setGrind] = useState<Grind>("Filtre");
  const [qty, setQty] = useState(1);
  const [sub, setSub] = useState(false);
  const unit = sub ? Math.round(p.price * 0.85) : p.price;
  return (
    <div className="buybox">
      <div className="opt-title">Öğütme</div>
      <div className="opts">
        {grinds.map((g) => (
          <button key={g} className={g === grind ? "on" : ""} onClick={() => setGrind(g)}>{g}</button>
        ))}
      </div>
      <div className="opt-title">Satın alma</div>
      <div className="plans">
        <button className={!sub ? "on" : ""} onClick={() => setSub(false)}><b>Tek seferlik</b><span>{tl(p.price)}</span></button>
        <button className={sub ? "on" : ""} onClick={() => setSub(true)}><b>Aylık abonelik <em>%15</em></b><span>{tl(Math.round(p.price * 0.85))}</span></button>
      </div>
      <div className="buy">
        <div className="qty big">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Azalt"><i className="ri-subtract-line" /></button>
          <em>{qty}</em>
          <button onClick={() => setQty(qty + 1)} aria-label="Artır"><i className="ri-add-line" /></button>
        </div>
        <button className="btn grow" onClick={() => add(p.slug, grind, qty)}>Sepete Ekle · {tl(unit * qty)}</button>
      </div>
    </div>
  );
}
