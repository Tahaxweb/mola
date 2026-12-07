"use client";

import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

export function CartFab() {
  const { count, setOpen, open } = useCart();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button className={`fab ${show && !open ? "show" : ""}`} onClick={() => setOpen(true)} aria-label={`Sepet, ${count} ürün`}>
      <i className="ri-shopping-bag-3-fill" />
      {count > 0 && <em key={count}>{count}</em>}
    </button>
  );
}
