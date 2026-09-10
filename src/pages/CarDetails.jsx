import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCarById } from "../api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import ImageLightbox from "../components/ImageLightbox.jsx";
import ReservationModal from "../components/ReservationModal.jsx";

export default function CarDetails({ lang = "fr", t, settings }) {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showReserveModal, setShowReserveModal] = useState(false);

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
      <section className="details-page">
        <div className="container" style={{ textAlign: "center", padding: "80px 0" }}>
          <p>{t("loading_cars")}</p>
        </div>
      </section>
    );
  }

  if (error || !car) {
    return (
      <section className="details-page">
        <div className="container" style={{ textAlign: "center", padding: "80px 0" }}>
          <p style={{ color: "var(--red)", marginBottom: "20px" }}>
            {error || (lang === "ar" ? "السيارة غير متوفرة" : "Voiture introuvable")}
          </p>
          <Link to="/" className="btn btn-outline">
            {t("back_to_catalog")}
          </Link>
        </div>
      </section>
    );
  }

  const phone = settings?.phone || "0555000000";
  const whatsappNumber = settings?.whatsapp?.replace(/[^0-9]/g, "") || "213555000000";
  const carTitle = `${car.brand} ${car.model} ${car.year || ""}`.trim();
  const carPriceStr = car.price ? `${Number(car.price).toLocaleString()} DA` : "";

  const quickWhatsappMsg = `${t("whatsapp_inquiry_prefix")} *${carTitle}* ${carPriceStr ? `(${carPriceStr})` : ""} ${t("whatsapp_inquiry_suffix")}`;
  const directWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quickWhatsappMsg)}`;

  return (
    <section className="details-page">
      <div className="container">
        {/* Breadcrumbs */}
        <Link to="/" className="back-link">
          <span>{lang === "ar" ? "←" : "←"}</span>
          <span>{t("back_to_catalog")}</span>
        </Link>

        <div className="details-grid">
          {/* Left Column: Interactive Gallery & Video */}
          <div className="details-media-col">
            <ImageLightbox
              images={car.images || []}
              mainImage={car.main_image_url}
              alt={`${car.brand} ${car.model}`}
            />

            {car.video_url && (
              <div className="details-video-box">
                <h3>🎬 {t("video_presentation")}</h3>
                <video controls preload="metadata">
                  <source src={car.video_url} />
                  {t("video_not_supported")}
                </video>
              </div>
            )}
          </div>

          {/* Right Column: Spec Summary & Action CTAs */}
          <div className="details-summary-card">
            <div className="details-header">
              <div style={{ marginBottom: "8px" }}>
                <StatusBadge status={car.status} lang={lang} />
              </div>
              <h1>{car.brand} {car.model}</h1>
              <div className="details-price-badge">
                {car.price
                  ? `${Number(car.price).toLocaleString()} DA`
                  : t("price_on_demand")}
              </div>
            </div>

            {/* Specs Grid */}
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">{t("spec_year")}</span>
                <span className="spec-val">{car.year || "-"}</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">{t("spec_mileage")}</span>
                <span className="spec-val">
                  {car.mileage ? `${Number(car.mileage).toLocaleString()} ${t("km_label")}` : "-"}
                </span>
              </div>

              <div className="spec-item">
                <span className="spec-label">{t("spec_fuel")}</span>
                <span className="spec-val">{car.fuel || "-"}</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">{t("spec_gearbox")}</span>
                <span className="spec-val">{car.gearbox || "-"}</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">{t("spec_engine")}</span>
                <span className="spec-val">{car.engine_name || "-"}</span>
              </div>

              <div className="spec-item">
                <span className="spec-label">{t("spec_color")}</span>
                <span className="spec-val">{car.color || "-"}</span>
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="details-description-box">
                <h3>{t("description_title")}</h3>
                <p>{car.description}</p>
              </div>
            )}

            {/* Primary Action Buttons */}
            <div className="details-actions-stack">
              {car.status !== "vendue" && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowReserveModal(true)}
                  style={{ width: "100%", padding: "14px", fontSize: "16px" }}
                >
                  <span>⭐</span>
                  <span>{t("btn_reserve")}</span>
                </button>
              )}

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: "100%", padding: "14px", fontSize: "15px" }}
              >
                <span>💬</span>
                <span>{t("btn_whatsapp")}</span>
              </a>

              <a
                href={`tel:${phone}`}
                className="btn btn-outline"
                style={{ width: "100%", padding: "12px", fontSize: "14px" }}
              >
                <span>📞</span>
                <span>{t("btn_call")} ({phone})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Pop-up Modal */}
      {showReserveModal && (
        <ReservationModal
          car={car}
          settings={settings}
          t={t}
          lang={lang}
          onClose={() => setShowReserveModal(false)}
        />
      )}
    </section>
  );
}
