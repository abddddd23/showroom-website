import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";

export default function CarCard({ car, lang = "fr", t }) {
  const imageUrl = car.main_image_url || "/image.jpeg";
  const kmLabel = t ? t("km_label") : "km";

  return (
    <article className={`car-card ${car.status === "vendue" ? "sold" : ""}`}>
      {/* Floating Status Pill */}
      <div className="status-badge-floating">
        <StatusBadge status={car.status} lang={lang} />
      </div>

      {/* Image Thumbnail */}
      <div className="car-card-img-wrap">
        <img src={imageUrl} alt={`${car.brand} ${car.model}`} loading="lazy" />
      </div>

      {/* Body */}
      <div className="car-card-body">
        <h3 className="car-card-title">
          {car.brand} {car.model}
        </h3>

        <div className="car-card-meta">
          {car.year && <span className="meta-item">📅 {car.year}</span>}
          {car.fuel && <span className="meta-item">⛽ {car.fuel}</span>}
          {car.mileage !== undefined && car.mileage !== null && (
            <span className="meta-item">🛣️ {Number(car.mileage).toLocaleString()} {kmLabel}</span>
          )}
          {car.gearbox && <span className="meta-item">⚙️ {car.gearbox}</span>}
        </div>

        <div className="car-card-footer">
          <div className="car-price-block">
            <span className="price-val">
              {car.price ? `${Number(car.price).toLocaleString()} DA` : (t ? t("price_on_demand") : "Prix sur demande")}
            </span>
          </div>

          <Link to={`/cars/${car.id}`} className="btn btn-primary">
            <span>{t ? t("view_details") : "Voir détails"}</span>
            <span>{lang === "ar" ? "←" : "→"}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
