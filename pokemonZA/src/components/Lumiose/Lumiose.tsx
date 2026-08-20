import lumiose from "../../assets/lumiose.jpg";

function Lumiose() {
  return (
    <section className="city-section" id="city">

      <div className="city-glow"></div>

      <div className="city-content">

        <p className="section-tag">
          A CIDADE DO FUTURO
        </p>

        <h2>
          BEM-VINDO A
          <span>LUMIOSE CITY</span>
        </h2>

        <div className="city-text">

          <p>
            Uma cidade onde pessoas e Pokémon vivem juntos.
          </p>

          <p>
            Explore as ruas, descubra novos mistérios e embarque
            em uma aventura diferente de tudo que você já viveu.
          </p>

        </div>

        <a href="#game" className="city-button">
          DESCOBRIR O JOGO
          <span>→</span>
        </a>

      </div>

      <div className="city-image">

        <div className="city-image-glow"></div>

        <img
          src={lumiose}
          alt="Lumiose City"
        />

      </div>

      <div className="city-number">
        01
      </div>

    </section>
  );
}

export default Lumiose;