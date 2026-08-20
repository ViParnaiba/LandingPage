import './Navbar.css'
const menuItems = [
  { label: "INÍCIO", target: "hero" },
  { label: "LUMIOSE", target: "city" },
  { label: "POKÉMON", target: "pokemon" },
  { label: "GAMEPLAY", target: "game" },
  { label: "BATALHAS", target: "battle" },
  { label: "MUNDO", target: "world" },
];

function Navbar() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="navbar">

      <button
        className="navbar-logo"
        onClick={() => scrollToSection("hero")}
      >
        <span>POKÉMON</span>
        <strong>LEGENDS Z-A</strong>
      </button>

      <nav className="navbar-menu">

        {menuItems.map((item) => (
          <button
            key={item.target}
            onClick={() => scrollToSection(item.target)}
          >
            {item.label}
          </button>
        ))}

      </nav>

      <button
        className="navbar-explore"
        onClick={() => scrollToSection("pokemon")}
      >
        EXPLORAR
        <span>↓</span>
      </button>

    </header>
  );
}

export default Navbar;