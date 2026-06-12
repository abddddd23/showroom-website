import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

function CarCard({ car }) {
  const imageUrl = car.main_image_url ? car.main_image_url : "/image.jpeg";

  return (
    <article className={`car-card ${car.status === "vendue" ? "sold" : ""}`}>
      <div className="car-image-wrapper">
        <img src={imageUrl} alt={`${car.brand} ${car.model}`} />
        <StatusBadge status={car.status} />
      </div>

      <div className="car-card-body">
        <h3>
          {car.brand} {car.model}
        </h3>

        <p className="car-meta">
          {car.year || "Année inconnue"} · {car.fuel || "Carburant inconnu"} ·{" "}
          {car.mileage ? `${car.mileage} km` : "Kilométrage inconnu"}
        </p>

        <p className="car-price">
          {car.price ? `${car.price.toLocaleString()} DA` : "Prix sur demande"}
        </p>

        <Link to={`/cars/${car.id}`} className="btn btn-outline">
          Voir détails
        </Link>
      </div>
    </article>
  );
}

export default CarCard;
