import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <img src="car.jpg" alt="Showroom logo" />
          <span>Showroom Cars</span>
        </Link>

        <nav>
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;