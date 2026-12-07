"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "./CartProvider";

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const home = usePathname() === "/";
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const over = home && !solid && !menu;
  return (
    <>
      <div className="announce">
        <span>250 g çekirdek kahve</span><i /><span>500 TL üzeri ücretsiz kargo</span><i /><span>Kavurma tarihi her pakette yazar</span>
      </div>
      <header className={`header ${over ? "over" : "solid"}`}>
        <nav className="wrap nav">
          <Link href="/" className="logo-link" aria-label="MOLA ana sayfa"><Logo tone={over ? "krem" : "turuncu"} height={34} /></Link>
          <ul className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <li><Link href="/#kahveler">Mağaza</Link></li>
            <li><Link href="/#harita">Menşeler</Link></li>
            <li><Link href="/#demleme">Demleme</Link></li>
            <li><Link href="/#abonelik">Abonelik</Link></li>
            <li><Link href="/#hikaye">Hikâyemiz</Link></li>
          </ul>
          <div className="icons">
            <button className="cartbtn" onClick={() => setOpen(true)}>Sepet [{count}]</button>
            <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menü"><i className={menu ? "ri-close-line" : "ri-menu-line"} /></button>
          </div>
        </nav>
      </header>
    </>
  );
}
