import Icon from "../ui/Icon";
const steps = [
  {
    n: "01",
    title: "İhtiyacınızı anlatın",
    body: "Kullanım amacı, ölçüler ve varsa teknik çiziminizi paylaşın.",
    icon: "message-square",
  },
  {
    n: "02",
    title: "Kapsamı netleştirelim",
    body: "Malzeme, adet ve teslim beklentinizi birlikte değerlendirelim.",
    icon: "sliders",
  },
  {
    n: "03",
    title: "Üretimi şekillendirelim",
    body: "İmalatınızı üzerinde anlaşılan gereksinimlere göre ele alalım.",
    icon: "tool",
  },
  {
    n: "04",
    title: "Teslimi planlayalım",
    body: "Tamamlanan işin teslim sürecini birlikte organize edelim.",
    icon: "check-square",
  },
];
export default function Process() {
  return (
    <section className="viva-process pt-6 pb-6">
      <div className="container">
        <div className="process-intro">
          <p className="eyebrow text-primary">NASIL ÇALIŞIYORUZ?</p>
          <h2 className="display-6">Bir fikirden, tamamlanan işe.</h2>
          <p>Her adımda aynı hedef: ihtiyacınıza uygun üretim.</p>
        </div>
        <div className="process-map">
          <div className="process-hub" aria-hidden="true">
            <span>VIVA MAKİNA</span>
            <strong>Projeniz</strong>
            <small>İhtiyaçtan üretime</small>
          </div>
          <ol className="process-nodes">
            {steps.map(({ n, title, body, icon }) => (
              <li key={n} className={`process-node node-${n}`}>
                <div className="node-heading">
                  <span className="node-icon" aria-hidden="true">
                    <Icon name={icon} />
                  </span>
                  <span className="node-index">ADIM {n}</span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
