import lumiose from "../../assets/lumiose.jpg";
import './Final.css'

function Final() {
  return (
    <section className="final-section">

      <div
        className="final-background"
        style={{
          backgroundImage: `url(${lumiose})`,
        }}
      ></div>

      <div className="final-overlay"></div>

      <div className="final-content">

        <p className="section-tag">
          O FUTURO DE LUMIOSE
        </p>

        <h2>
          O FUTURO
          <span>ESTÁ EM SUAS MÃOS.</span>
        </h2>

        <div className="final-logo">

          <small>
            POKÉMON LEGENDS
          </small>

          <strong>
            Z-A
          </strong>

        </div>

        <p className="final-description">
          Uma nova aventura. Uma nova cidade.
          Uma nova maneira de viver com Pokémon.
        </p>

        <a href="#hero" className="final-button">
          EXPLORAR NOVAMENTE

          <span>
            ↑
          </span>
        </a>

      </div>

      <div className="final-footer">

        <span>
          POKÉMON LEGENDS Z-A
        </span>

        <span>
          2026
        </span>

      </div>

    </section>
  );
}

export default Final;