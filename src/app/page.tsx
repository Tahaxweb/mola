import Image from "next/image";
import Link from "next/link";
import { Shop } from "@/components/Shop";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { CountUp } from "@/components/CountUp";
import { Tilt } from "@/components/Tilt";
import { FunFact } from "@/components/FunFact";
import { MethodCloud } from "@/components/MethodCloud";
import { IgStrip } from "@/components/IgStrip";
import { Countdown } from "@/components/Countdown";
import { products, tl } from "@/lib/products";

const pins = [
  { c: "Kolombiya", x: 25, y: 56, side: "l" },
  { c: "Brezilya", x: 32, y: 67, side: "r" },
  { c: "Etiyopya", x: 57.3, y: 54.5, side: "r" },
  { c: "Kenya", x: 56.7, y: 62, side: "r" },
];

const faq = [
  { q: "Kahveler ne zaman kavruluyor?", a: "Her hafta küçük partilerde kavuruyoruz. Siparişin kavurma gününden sonra paketlenir ve pakette kavurma tarihi yazar; kahve en lezzetli halini 2–4 hafta arasında verir." },
  { q: "Hangi öğütmeyi seçmeliyim?", a: "Filtre kahve makinesi ve V60 için “Filtre”, espresso makinesi için “Espresso”, moka potu için “Moka Potu” seç. Evde değirmenin varsa “Çekirdek” en taze lezzeti verir." },
  { q: "Kargo ne kadar sürer, ücretsiz mi?", a: "16:00'a kadar verilen siparişler aynı gün kargoya çıkar. 500 TL ve üzeri siparişlerde kargo ücretsizdir." },
  { q: "Aboneliği istediğim zaman iptal edebilir miyim?", a: "Evet. Aylık abonelikte %15 indirim kazanırsın; ertelemek ya da iptal etmek için tek tıklama yeterli, taahhüt yok." },
  { q: "Kahveler etik ve adil ticaretle mi alınıyor?", a: "Çiftçilerle doğrudan çalışır, piyasa fiyatının üzerinde ödeme yaparız. Her paketin etiketinde menşe bölgesi, çeşit ve işlem yöntemi şeffafça yazar." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <video className="hero-bg" autoPlay muted loop playsInline preload="auto" poster="/video/hero-poster.jpg" aria-hidden="true"><source src="/video/hero.mp4" type="video/mp4" /></video>
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <h1 className="hero-words">{[["Bir", "yudumda"], ["dört", "kıta."]].map((line, li) => <span className="hl" key={li}>{line.map((w, i) => <span key={w}><span style={{ animationDelay: `${200 + (li * 2 + i) * 120}ms` }}>{w}</span>{" "}</span>)}</span>)}</h1>
          <p className="hero-sub">Kolombiya’dan Kenya’ya, çiftçisi bilinen çekirdekler. Taze kavrulur, kapına gelir; sen sadece molanın tadını çıkar.</p>
          <Link href="#kahveler" className="btn lime">Şimdi İncele</Link>
        </div>
        <ul className="hero-stats wrap">
          <li><b><CountUp to={4} /></b><span>menşe</span></li>
          <li><b><CountUp to={84} suffix="+" /></b><span>kupa puanı</span></li>
          <li><b><CountUp to={7} suffix=" gün" /></b><span>içinde kavrum</span></li>
        </ul>
        <Countdown />
      </section>

      <section className="quartet">
        <div className="wrap quartet-grid">
          <Reveal className="quartet-copy">
            <span className="eyebrow light">Hepsini dene</span>
            <h2>Dörtlü Seti Al</h2>
            <p>Dört ülke, dört karakter. Filtre, espresso ve moka için ihtiyacın olan her şey tek kutuda.</p>
            <Link href="#kahveler" className="btn ghost-light">Seti Gör</Link>
          </Reveal>
          <Reveal delay={100}><Tilt max={6}><div className="quartet-img"><Image src="/img/g/quartet.png" alt="MOLA dörtlü set" width={1200} height={900} /></div></Tilt></Reveal>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <Reveal><Image className="doodle drop" src="/img/g/doodle-kiraz-koyu.png" alt="" width={160} height={160} /></Reveal>
          <Reveal><h2 className="big">Taze kavrulmuş kahve,</h2></Reveal>
          <Reveal delay={120}><h2 className="big right">tadını hemen anlarsın.</h2></Reveal>
          <div className="captions">
            <p><span>Mutlu kiraz, mutlu fincan</span>En iyi kahve, en iyi yerde yetişir. Biz yüksek rakımlı, meyvemsi ve tatlı çeşitleri seviyoruz.</p>
            <p><span>Tazelik her şeydir</span>Kahveler küçük partilerde kavrulur, hemen paketlenir ve doğrudan kapına gelir.</p>
          </div>
        </div>
      </section>

      <section className="wordmark-sec">
        <div className="wrap">
          <Reveal><Image className="giant" src="/img/logo-kelime-koyu.png" alt="MOLA" width={1400} height={480} /></Reveal>
          <Reveal delay={80}><p className="sub-serif">Kahve, olması gerektiği gibi.</p></Reveal>
        </div>
      </section>

      <section id="kahveler" className="section shop">
        <div className="wrap">
          <Reveal><Shop /></Reveal>
          <Reveal><div className="center"><Link href="#kahveler" className="btn wide">Hepsini Gör <i className="ri-arrow-right-line" /></Link></div></Reveal>
        </div>
      </section>

      <section className="funfact"><div className="wrap"><Reveal><FunFact /></Reveal></div></section>

      <section id="harita" className="map">
        <div className="wrap">
          <Reveal><div className="sec-head light"><span className="eyebrow">Kahve kuşağı</span><h2>Ekvatorun iki yanında, dört durak.</h2><p>Dünyanın en iyi kahveleri aynı enlem kuşağında yetişir. Biz de bu hattı gezip her durağın en iyisini topluyoruz.</p></div></Reveal>
          <Reveal>
            <div className="worldmap">
              <Image src="/img/harita.png" alt="Kahve menşeleri dünya haritası" width={1774} height={887} />
              {pins.map((p) => (
                <div key={p.c} className={`pin ${p.side}`} style={{ left: `${p.x}%`, top: `${p.y}%`, ["--d" as string]: `${400 + pins.indexOf(p) * 250}ms` }}>
                  <i /><b>{p.c}</b>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="origin-row">
            {products.map((p) => (
              <Link key={p.slug} href={`/urun/${p.slug}`} className="origin">
                <b>{p.country}</b>
                <span className="mono">{p.region} · {p.altitude}</span>
                <span>{p.notes.join(" · ")}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={["Bir mola, bin tarif", "Filtre", "Espresso", "Soğuk demleme", "Moka potu"]} />
      <section id="demleme" className="brew">
        <div className="wrap"><Reveal><MethodCloud /></Reveal></div>
      </section>

      <section id="hikaye" className="harvest">
        <Image className="harvest-bg" src="/img/g/hasat.png" alt="" fill sizes="100vw" />
        <div className="harvest-shade" />
        <div className="wrap harvest-grid">
          <Reveal><h2>Kahveyi çok ciddiye alan insanlar tarafından yapıldı.</h2><Link href="#kahveler" className="btn lime">Hikâyemizi Oku</Link></Reveal>
          <Reveal delay={100}><div className="harvest-card"><span>Şimdi hasat</span><b>Huila, Kolombiya</b><span>Hasat sezonu</span><b>Kasım – Ocak</b></div></Reveal>
        </div>
      </section>

      <section id="abonelik" className="sub-sec">
        <div className="wrap sub-grid">
          <Reveal>
            <span className="eyebrow dark">Abonelik</span>
            <h2>Kahven bitmeden kapında.</h2>
            <p>Sevdiğin menşeyi seç, her ay taze kavrulmuş olarak gelsin. %15 indirimli, kargo bizden, istediğin an ertele ya da iptal et.</p>
            <ul className="ticks">
              <li><i className="ri-check-line" />Her ayın başında taze kavrum</li>
              <li><i className="ri-check-line" />Tüm ürünlerde %15 indirim</li>
              <li><i className="ri-check-line" />Taahhüt yok, tek tıkla iptal</li>
            </ul>
            <Link href="/urun/kolombiya-huila" className="btn">Abone Ol · {tl(Math.round(389 * 0.85))}<i className="ri-arrow-right-line" /></Link>
          </Reveal>
          <Reveal delay={100}><Tilt max={8}><div className="sub-img"><Image src="/img/g/stone-kolombiya.png" alt="MOLA Kolombiya" width={640} height={800} /></div></Tilt></Reveal>
        </div>
      </section>

      <section className="ig-sec">
        <div className="wrap ig-head"><p>Başka neler demlediğimize bak:</p><Link href="#" className="btn small lime">Takip Et <i className="ri-instagram-line" /></Link></div>
        <IgStrip />
      </section>

      <section className="section faq-sec">
        <div className="wrap faq-grid">
          <Reveal><span className="eyebrow">Sıkça sorulanlar</span><h2>Aklına takılanlar.</h2><p>Cevabını bulamazsan bize yaz, aynı gün dönüş yapıyoruz.</p></Reveal>
          <Reveal delay={80}><Faq items={faq} /></Reveal>
        </div>
      </section>
    </>
  );
}
