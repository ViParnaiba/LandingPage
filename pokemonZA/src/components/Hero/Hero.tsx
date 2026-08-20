import lumiose from "../../assets/lumiose.jpg";

function Hero() {
  return (
    <section className="hero">

      <div
        className="hero-background"
        style={{ backgroundImage: `url(${lumiose})` }}
      ></div>

      <div className="hero-overlay"></div>

      <div className="particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="hero-content">

        <p className="hero-subtitle">
          POKÉMON LEGENDS
        </p>

        <h1>Z-A</h1>

        <p className="hero-description">
          Uma nova aventura está prestes a começar.
        </p>

        

      </div>

      <div className="scroll-indicator">
        <span>SCROLL PARA EXPLORAR</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default Hero;