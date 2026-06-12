import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCarById } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";

function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCar() {
      try {
        setLoading(true);
        setError("");

        const data = await getCarById(id);
        setCar(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCar();
  }, [id]);

  if (loading) {
    return (
      <section className="page">
        <div className="container">
          <p className="message">Chargement...</p>
        </div>
      </section>
    );
  }

  if (error || !car) {
    return (
      <section className="page">
        <div className="container">
          <p className="message error">{error || "Voiture introuvable"}</p>

          <Link to="/" className="btn">
            Retour
          </Link>
        </div>
      </section>
    );
  }

  const imageUrl = car.main_image_url ? car.main_image_url : "/image.jpeg";

  return (
    <section className="page">
      <div className="container">
        <Link to="/" className="back-link">
          ← Retour aux voitures
        </Link>

        <div className="details">
          <div>
            <div className="details-image">
              <img src={imageUrl} alt={`${car.brand} ${car.model}`} />
              <StatusBadge status={car.status} />
            </div>

            {car.video_url && (
              <div className="details-video">
                <h3>Vidéo</h3>

                <video controls>
                  <source src={car.video_url} />
                  Votre navigateur ne supporte pas la vidéo.
                </video>
              </div>
            )}
          </div>

          <div className="details-content">
            <h1>
              {car.brand} {car.model}
            </h1>

            <p className="details-price">
              {car.price
                ? `${car.price.toLocaleString()} DA`
                : "Prix sur demande"}
            </p>

            <div className="details-list">
              <p>
                <strong>Année:</strong> {car.year || "-"}
              </p>

              <p>
                <strong>Kilométrage:</strong>{" "}
                {car.mileage ? `${car.mileage} km` : "-"}
              </p>

              <p>
                <strong>Carburant:</strong> {car.fuel || "-"}
              </p>

              <p>
                <strong>Boîte:</strong> {car.gearbox || "-"}
              </p>

              <p>
                <strong>Moteur:</strong> {car.engine_name || "-"}
              </p>

              <p>
                <strong>Couleur:</strong> {car.color || "-"}
              </p>
            </div>

            {car.description && (
              <div className="description">
                <h3>Description</h3>
                <p>{car.description}</p>
              </div>
            )}

            <Link to="/contact" className="btn">
              Contacter le showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
