import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, tl } from "@/lib/products";
import { RoastDots } from "@/components/RoastDots";
import { Checker } from "@/components/Checker";
import { ProductCard } from "@/components/ProductCard";
import { BuyBox } from "@/components/BuyBox";
import { Faq } from "@/components/Faq";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <section className="pdp">
        <div className="wrap pdp-grid">
          <div className="pdp-img" style={{ background: p.tone }}>
            <Image src={p.image} alt={`MOLA ${p.country}`} width={900} height={900} priority />
          </div>
          <div className="pdp-info">
            <p className="crumb"><Link href="/">Ana Sayfa</Link> / <Link href="/#kahveler">Kahveler</Link> / {p.country}</p>
            <div className="tagrow big">{p.tags.map((t) => <i key={t}>{t}</i>)}</div>
            <h1>{p.country}</h1>
            <p className="mono sub">{p.region} · 250 g çekirdek</p>
            <div className="price"><b>{tl(p.price)}</b><span>KDV dahil · fincan başı ~{Math.round(p.price / 16)} TL</span></div>
            <p className="blurb">{p.blurb}</p>
            <dl className="spec">
              <dt>Bölge</dt><dd>{p.region}</dd>
              <dt>Çeşit</dt><dd>{p.variety}</dd>
              <dt>Yükseklik</dt><dd>{p.altitude}</dd>
              <dt>İşlem</dt><dd>{p.process}</dd>
              <dt>Notalar</dt><dd>{p.notes.join(", ")}</dd>
              <dt>Kavurma</dt><dd><RoastDots level={p.roast} /></dd>
            </dl>
            <BuyBox p={p} />
            <ul className="trust"><li><i className="ri-fire-line" />Haftalık taze kavrum</li><li><i className="ri-refund-2-line" />14 gün iade</li><li><i className="ri-truck-line" />Aynı gün kargo</li></ul>
          </div>
        </div>
      </section>
      <section className="pdp-more">
        <div className="wrap pdp-more-grid">
          <div>
            <span className="eyebrow">Hikâyesi</span>
            <h2>{p.country}, {p.region}</h2>
            <p>{p.story}</p>
          </div>
          <div className="recipe">
            <span className="eyebrow">Önerilen tarif</span>
            <h3>{p.recipe.method}</h3>
            <ul>
              <li><i className="ri-scales-3-line" /><span>{p.recipe.dose}</span></li>
              <li><i className="ri-drop-line" /><span>{p.recipe.water}</span></li>
              <li><i className="ri-timer-line" /><span>{p.recipe.time}</span></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section pdp-faq">
        <div className="wrap faq-grid">
          <div><span className="eyebrow">Kargo ve iade</span><h2>Bilmen gerekenler.</h2></div>
          <Faq items={[
            { q: "Kahve ne zaman kavruluyor?", a: "Siparişten kısa süre önce, küçük partilerde kavrulur; kavurma tarihi paketin üstünde yazar." },
            { q: "Ne kadar sürede gelir?", a: "16:00'a kadar verilen siparişler aynı gün kargoya çıkar, genellikle 1–2 iş gününde ulaşır." },
            { q: "İade edebilir miyim?", a: "Açılmamış paketleri 14 gün içinde iade edebilirsin." },
          ]} />
        </div>
      </section>
      <Checker a="#FF5B14" b="#F7EFE2" size={22} height={44} />
      <section className="section">
        <div className="wrap">
          <div className="sec-head"><h2>Diğer menşeler</h2></div>
          <div className="grid3">{others.map((o) => <ProductCard key={o.slug} p={o} />)}</div>
        </div>
      </section>
    </>
  );
}
