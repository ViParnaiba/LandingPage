import "./App.css";

import Hero from "./components/Hero/Hero";
import Lumiose from "./components/Lumiose/Lumiose";
import Game from "./components/Game/Game";
import Pokemon from "./components/Pokemon/Pokemon";
import City from "./components/City/City";
import Gameplay from "./components/Gameplay/Gameplay";
import Battle from "./components/Battle/Battle";
import World from "./components/World/World";
import Final from "./components/Final/Final";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Lumiose />
      <Game />
      <Pokemon />
      <City />
      <Gameplay />
      <Battle />
      <World />
      <Final />
    </main>
  );
}

export default App;