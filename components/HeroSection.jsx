import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="heroSection">
      <h1 className="heroTitle">Hoş Geldiniz</h1>
      <p className="heroSubtitle">
        Modern ve kullanıcı dostu arayüzümüzle tanışın
      </p>
      <Link href="/register" className="heroButton">
        Hemen Başla
      </Link>
    </section>
  );
}
