"use client";

import Image from "next/image";
import { useCart } from "./CartProvider";
import { products, tl, FREE_SHIPPING } from "@/lib/products";

export function CartDrawer() {
  const { open, setOpen, lines, setQty, subtotal, count } = useCart();
  const left = Math.max(0, FREE_SHIPPING - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="drawer-head">
          <h3>Sepetin <span>({count})</span></h3>
          <button onClick={() => setOpen(false)} aria-label="Kapat"><i className="ri-close-line" /></button>
        </div>
        <div className="ship">
          <p>{left > 0 ? <>Ücretsiz kargoya <b>{tl(left)}</b> kaldı</> : <b>Ücretsiz kargo kazandın!</b>}</p>
          <div className="bar"><i style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="drawer-body">
          {lines.length === 0 && (
            <div className="empty"><i className="ri-shopping-bag-3-line" /><p>Sepetin henüz boş.<br />Dünyadan bir mola seç.</p></div>
          )}
          {lines.map((l) => {
            const p = products.find((x) => x.slug === l.slug)!;
            return (
              <div className="line" key={l.slug + l.grind}>
                <Image src={p.image} alt={p.country} width={84} height={84} />
                <div className="line-info">
                  <b>{p.country} · {p.region}</b>
                  <span className="mono">250 g · {l.grind}</span>
                  <div className="qty">
                    <button onClick={() => setQty(l.slug, l.grind, l.qty - 1)} aria-label="Azalt"><i className="ri-subtract-line" /></button>
                    <em>{l.qty}</em>
                    <button onClick={() => setQty(l.slug, l.grind, l.qty + 1)} aria-label="Artır"><i className="ri-add-line" /></button>
                  </div>
                </div>
                <b className="line-price">{tl(p.price * l.qty)}</b>
              </div>
            );
          })}
        </div>
        <div className="drawer-foot">
          <div className="sum"><span>Ara toplam</span><b>{tl(subtotal)}</b></div>
          <button className="btn full" disabled={lines.length === 0}>Ödemeye Geç <i className="ri-arrow-right-line" /></button>
          <p className="mono">Eğitim amaçlı kurgusal mağaza, gerçek ödeme alınmaz.</p>
        </div>
      </aside>
    </>
  );
}
