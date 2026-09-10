import React, { useState } from "react";
import { createReservation } from "../api.js";

export default function ReservationModal({ car, settings, t, lang, onClose }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const whatsappPhone = settings?.whatsapp?.replace(/[^0-9]/g, "") || "213555000000";

  const carInfo = `${car.brand} ${car.model} ${car.year || ""}`.trim();
  const carPriceStr = car.price ? `${Number(car.price).toLocaleString()} DA` : "";

  const whatsappMessage = `${t("whatsapp_inquiry_prefix")} *${carInfo}* ${carPriceStr ? `(${carPriceStr})` : ""} ${t("whatsapp_inquiry_suffix")}\n\n👤 *Nom:* ${fullName || "Client"}\n📱 *Téléphone:* ${phone || "-"}\n💬 *Note:* ${note || "Demande de contact"}`;

  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError("Veuillez remplir votre nom et votre numéro de téléphone.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createReservation({
        car_id: car.id,
        full_name: fullName.trim(),
        phone: phone.trim(),
        note: note.trim(),
      });

      setSuccess(true);
    } catch (err) {
      // Even if backend fails (e.g. offline), we still allow WhatsApp flow!
      console.error(err);
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>

        <div className="modal-header">
          <span className="modal-badge">{car.brand} {car.model}</span>
          <h2>{t("modal_reserve_title")}</h2>
          <p>{t("modal_reserve_desc")}</p>
        </div>

        {success ? (
          <div className="modal-success-box">
            <div className="success-icon">✓</div>
            <h3>{t("modal_success")}</h3>
            <p>Notre équipe vous recontactera très rapidement par téléphone.</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp-full"
            >
              <span>💬</span> {t("modal_whatsapp_cta")}
            </a>

            <button type="button" className="btn btn-outline" onClick={onClose} style={{ marginTop: "12px", width: "100%" }}>
              {t("modal_close")}
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            {error && <p className="modal-error">{error}</p>}

            <div className="form-group">
              <label>{t("modal_full_name")} *</label>
              <input
                type="text"
                required
                placeholder={lang === "ar" ? "محمد بن علي" : "ex: Mohamed Benali"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>{t("modal_phone")} *</label>
              <input
                type="tel"
                required
                placeholder={lang === "ar" ? "0555 12 34 56" : "0555 12 34 56"}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>{t("modal_note")}</label>
              <textarea
                rows="3"
                placeholder={lang === "ar" ? "أرغب في الاستفسار عن إمكانية معاينة السيارة غدا..." : "Je souhaite voir le véhicule samedi..."}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: "100%", justifyContent: "center" }}>
              {loading ? t("modal_submitting") : t("modal_submit")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
