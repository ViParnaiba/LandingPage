import chikorita from "../../assets/chikorita.png";
import totodile from "../../assets/totodille.png";
import './Battle.css'
type Fighter = {
  name: string;
  image: string;
  side: "left" | "right";
};

const fighters: Fighter[] = [
  {
    name: "CHIKORITA",
    image: chikorita,
    side: "left",
  },
  {
    name: "TOTODILE",
    image: totodile,
    side: "right",
  },
];

function Battle() {
  return (
    <section className="battle-section" id="battle">

      <div className="battle-background"></div>

      <div className="battle-grid"></div>

      <div className="battle-header">

        <p className="section-tag">
          PREPARE-SE PARA LUTAR
        </p>

        <h2>
          BATALHAS
          <span>EM UMA NOVA ERA.</span>
        </h2>

      </div>


      <div className="battle-stage">

        {fighters.map((fighter) => (

          <div
            className={`fighter fighter-${fighter.side}`}
            key={fighter.name}
          >

            <img
              src={fighter.image}
              alt={fighter.name}
            />

            <h3>
              {fighter.name}
            </h3>

          </div>

        ))}


        <div className="battle-vs">
          <span>VS</span>
        </div>

      </div>


      <div className="battle-bottom">

        <p>
          Prepare seu time. Escolha seus movimentos.
          Enfrente seus adversários.
        </p>

        <a href="#game" className="battle-button">
          CONHEÇA AS BATALHAS
          <span>→</span>
        </a>

      </div>

    </section>
  );
}

export default Battle;