import Image from "next/image";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <div className="foot-news">
          <p>Dostlar, dostlara taze kahve haberini verir.</p>
          <form action="#"><input type="email" placeholder="E-posta adresin" aria-label="E-posta" /><button type="button" aria-label="Gönder"><i className="ri-arrow-right-line" /></button></form>
        </div>
        <div className="foot-cols">
          <div><h4>Mağaza</h4><p>Dörtlü Set</p><p>Kolombiya</p><p>Etiyopya</p><p>Kenya</p><p>Brezilya</p><p>Hediye Kartı</p></div>
          <div><h4>MOLA</h4><p>Hikâyemiz</p><p>Blog</p><p>SSS</p><p>Toptan</p><p>İletişim</p></div>
          <div><h4>Sosyal</h4><p>Instagram</p><p>TikTok</p><p>X</p></div>
        </div>
      </div>
      <p className="wrap fine"><span>© 2026 MOLA Specialty Coffee</span><span>Eğitim amaçlı kurgusal marka</span></p>
      <Image className="foot-logo" src="/img/logo-kelime-turuncu.png" alt="MOLA" width={1400} height={480} />
    </footer>
  );
}
