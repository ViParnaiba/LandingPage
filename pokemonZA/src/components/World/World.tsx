import exploration from "../../assets/exploration.jpg";
import lumiose from "../../assets/lumiose.jpg";
import night from "../../assets/lumiose-night.jpg";
import './World.css'

type WorldItem = {
  number: string;
  title: string;
  description: string;
  image: string;
};

const worldItems: WorldItem[] = [
  {
    number: "01",
    title: "EXPLORAÇÃO",
    description:
      "Percorra as ruas de Lumiose e descubra novos caminhos.",
    image: exploration,
  },
  {
    number: "02",
    title: "LUMIOSE CITY",
    description:
      "Uma cidade onde humanos e Pokémon compartilham o mesmo espaço.",
    image: lumiose,
  },
  {
    number: "03",
    title: "VIDA NOTURNA",
    description:
      "Quando o sol se põe, Lumiose ganha uma nova atmosfera.",
    image: night,
  },
];

function World() {
  return (
    <section className="world-section" id="world">

      <div className="world-header">

        <div>
          <p className="section-tag">
            DESCUBRA O MUNDO
          </p>

          <h2>
            UM MUNDO
            <span>PARA EXPLORAR.</span>
          </h2>
        </div>

        <p className="world-intro">
          Lumiose City está cheia de lugares para descobrir,
          pessoas para conhecer e histórias para viver.
        </p>

      </div>


      <div className="world-grid">

        {worldItems.map((item) => (

          <article
            className="world-card"
            key={item.number}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="world-card-overlay"></div>

            <div className="world-number">
              {item.number}
            </div>

            <div className="world-card-content">

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

              <span className="world-arrow">
                →
              </span>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default World;