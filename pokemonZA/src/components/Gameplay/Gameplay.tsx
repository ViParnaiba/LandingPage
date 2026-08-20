import gameplay from "../../assets/gameplay.jpg";
import './Gameplay.css'
const gameFeatures = [
  {
    number: "01",
    title: "EXPLORE",
    text: "Descubra cada canto de Lumiose City.",
  },
  {
    number: "02",
    title: "BATALHE",
    text: "Enfrente Pokémon em batalhas dinâmicas.",
  },
  {
    number: "03",
    title: "DESCUBRA",
    text: "Encontre os mistérios escondidos pela cidade.",
  },
];

function Gameplay() {
  return (
    <section className="game-section" id="game">

      <div className="game-image">
        <img
          src={gameplay}
          alt="Pokémon Legends Z-A gameplay"
        />
      </div>

      <div className="game-overlay"></div>

      <div className="game-content">

        <div className="game-heading">

          <p className="section-tag">
            UMA NOVA EXPERIÊNCIA
          </p>

          <h2>
            EXPLORE.
            <span>BATALHE.</span>
            DESCUBRA.
          </h2>

        </div>


        <div className="game-features">

          {gameFeatures.map((feature) => (
            <div
              className="game-feature"
              key={feature.number}
            >

              <span className="game-feature-number">
                {feature.number}
              </span>

              <div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.text}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Gameplay;