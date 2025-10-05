export default function FeaturesSection() {
  const features = [
    {
      icon: "🚀",
      title: "Hızlı",
      description: "Saniyeler içinde işlemlerinizi tamamlayın",
    },
    {
      icon: "🔒",
      title: "Güvenli",
      description: "Verileriniz güvende, gizliliğiniz korunuyor",
    },
    {
      icon: "💡",
      title: "Kullanışlı",
      description: "Kolay kullanım ile herkesin kullanabileceği arayüz",
    },
  ];

  return (
    <section className="featuresSection">
      <h2 className="sectionTitle">Özelliklerimiz</h2>
      <div className="featuresGrid">
        {features.map((feature, index) => (
          <div key={index} className="featureCard">
            <div className="featureIcon">{feature.icon}</div>
            <h3 className="featureTitle">{feature.title}</h3>
            <p className="featureDescription">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
