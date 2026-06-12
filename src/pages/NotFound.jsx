import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page">
      <div className="container not-found">
        <h1>404</h1>
        <p>Page introuvable.</p>

        <Link to="/" className="btn">
          Retour à l'accueil
        </Link>
      </div>
    </section>
  );
}

export default NotFound;