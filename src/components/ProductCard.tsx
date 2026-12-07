"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product, tl } from "@/lib/products";
import { useCart } from "./CartProvider";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const [bump, setBump] = useState(false);
  return (
    <article className="gcard">
      <Link href={`/urun/${p.slug}`} className="gcard-img">
        <span className="pill">{p.tags[0]}</span>
        <span className="pricetag">{tl(p.price)}</span>
        <Image src={p.image} alt={`MOLA ${p.country} ${p.region}`} width={640} height={800} />
      </Link>
      <div className="gcard-meta"><span>{p.region}</span><span>250 g</span><span>{p.process}</span></div>
      <h3>“{p.country}”<br /><em>Tek Menşe Çekirdek Kahve</em></h3>
      <p className="gcard-tag">{p.notes.join(" · ")}</p>
      <button className={`btn pill-btn ${bump ? "bump" : ""}`} onClick={() => { add(p.slug); setBump(true); setTimeout(() => setBump(false), 500); }}>
        Sepete ekle <i className="ri-add-circle-fill" />
      </button>
    </article>
  );
}
