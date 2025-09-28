import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="brand">Marca Patito</NavLink>
        <nav className="nav">
          <NavLink to="/" end className={({isActive}) => `nav__link ${isActive ? "nav__link--active" : ""}`}>Inicio</NavLink>
          <NavLink to="/nosotros" className={({isActive}) => `nav__link ${isActive ? "nav__link--active" : ""}`}>Nosotros</NavLink>
          <NavLink to="/servicios" className={({isActive}) => `nav__link ${isActive ? "nav__link--active" : ""}`}>Servicios</NavLink>
          <NavLink to="/contactanos" className={({isActive}) => `nav__link ${isActive ? "nav__link--active" : ""}`}>Contáctanos</NavLink>
        </nav>
      </div>
    </header>
  );
}
