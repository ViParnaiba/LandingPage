import cityImage from "../../assets/lumiose-city.jpg";
import './City.css'

function City() {
  return (
    <section className="new-city-section" id="city">

      <div
        className="new-city-image"
        style={{
          backgroundImage: `url(${cityImage})`,
        }}
      ></div>

      <div className="new-city-overlay"></div>

      <div className="new-city-content">

        <p className="section-tag">
          UMA NOVA ERA
        </p>

        <h2>
          A NOVA
          <span>LUMIOSE.</span>
        </h2>

        <p className="new-city-description">
          Uma cidade reconstruída para uma nova geração.
          Explore cada rua, encontre novos Pokémon e descubra
          os segredos escondidos entre seus arranha-céus.
        </p>

        <div className="new-city-line"></div>

        <span className="new-city-number">
          02 / LUMIOSE CITY
        </span>

      </div>

    </section>
  );
}

export default City;