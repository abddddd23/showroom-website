import React, { useEffect, useState } from "react";
import { getCars } from "../api.js";
import CarCard from "../components/CarCard.jsx";
import CarFilters from "../components/CarFilters.jsx";

export default function Home({ lang = "fr", t }) {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    brand: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        setError("");

        const data = await getCars(filters);
        setCars(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, [filters]);

  return (
    <section className="page">
      <div className="container">
        {/* Luxury Hero Banner */}
        <div className="hero">
          <div className="hero-pill">
            <span className="pulse-dot"></span>
            <span>{t("hero_badge")}</span>
          </div>

          <h1>{t("hero_title")}</h1>
          <p>{t("hero_desc")}</p>
        </div>

        {/* Filters */}
        <CarFilters filters={filters} onChange={setFilters} t={t} />

        {/* State Messages */}
        {loading && (
          <div style={{ textAlign: "center", padding: "40px", color: "var(--text-secondary)" }}>
            <p>{t("loading_cars")}</p>
          </div>
        )}

        {error && (
          <div style={{ textAlign: "center", padding: "40px", color: "var(--red)" }}>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && cars.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "16px" }}>{t("no_cars_found")}</p>
          </div>
        )}

        {/* Cars Responsive Grid */}
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} lang={lang} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}