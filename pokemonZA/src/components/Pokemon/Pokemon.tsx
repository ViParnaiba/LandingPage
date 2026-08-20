import './Pokemon.css'

import type { CSSProperties } from "react";

import chikorita from "../../assets/chikorita.png";
import totodile from "../../assets/totodille.png";
import tepig from "../../assets/tepig.png";

type PokemonData = {
  id: string;
  name: string;
  type: string;
  image: string;
  accent: string;
};

const pokemonList: PokemonData[] = [
  {
    id: "01",
    name: "CHIKORITA",
    type: "POKÉMON",
    image: chikorita,
    accent: "#8bcf5b",
  },
  {
    id: "02",
    name: "TOTODILE",
    type: "POKÉMON",
    image: totodile,
    accent: "#4bb7ff",
  },
  {
    id: "03",
    name: "TEPIG",
    type: "POKÉMON",
    image: tepig,
    accent: "#ff7043",
  },
];

function Pokemon() {
  return (
    <section className="pokemon-section" id="pokemon">

      {/* Fundo */}
      <div className="pokemon-bg"></div>

      {/* Cabeçalho */}
      <div className="pokemon-header">

        <p className="section-tag">
          ENCONTRE SEU PARCEIRO
        </p>

        <h2>
          POKÉMON
          <span>AO SEU LADO.</span>
        </h2>

        <p>
          Escolha seu parceiro e embarque em uma nova aventura
          pelas ruas de Lumiose City.
        </p>

      </div>

      {/* Cards */}
      <div className="pokemon-showcase">

        {pokemonList.map((pokemon, index) => (

          <div
            className={`pokemon-card ${
              index === 1 ? "pokemon-card-main" : ""
            }`}
            key={pokemon.id}
            style={
              {
                "--pokemon-accent": pokemon.accent,
              } as CSSProperties
            }
          >

            {/* Número */}
            <div className="pokemon-number">
              {pokemon.id}
            </div>

            {/* Brilho */}
            <div className="pokemon-card-glow"></div>

            {/* Imagem */}
            <img
              className="pokemon-image"
              src={pokemon.image}
              alt={pokemon.name}
            />

            {/* Informações */}
            <div className="pokemon-info">

              <h3>
                {pokemon.name}
              </h3>

              <span>
                {pokemon.type}
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Pokemon;
