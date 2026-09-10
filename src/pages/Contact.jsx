import React from "react";

export default function Contact({ lang = "fr", t, settings }) {
  const showroomName = settings?.showroom_name || "Showroom Auto";
  const whatsappNumber = settings?.whatsapp?.replace(/[^0-9]/g, "");
  const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;
  const phone = settings?.phone || "0555000000";

  return (
    <section className="contact-page-wrap">
      <div className="container">
        <div className="contact-card-main">
          <div className="hero-pill">
            <span className="pulse-dot"></span>
            <span>{t("nav_contact")}</span>
          </div>

          <h1>{showroomName}</h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: "20px" }}>
            {t("contact_desc")}
          </p>

          <div className="contact-items-list">
            <div className="contact-item-box">
              <strong>📞 {t("info_phone")}</strong>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>

            {whatsappNumber && (
              <div className="contact-item-box">
                <strong>💬 {t("info_whatsapp")}</strong>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  {settings?.whatsapp} (Chat direct)
                </a>
              </div>
            )}

            {settings?.email && (
              <div className="contact-item-box">
                <strong>✉️ {t("info_email")}</strong>
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
            )}

            {settings?.address && (
              <div className="contact-item-box">
                <strong>📍 {t("info_address")}</strong>
                <span>{settings.address}</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          {(settings?.facebook || settings?.instagram || settings?.tiktok) && (
            <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid var(--line)" }}>
              <p style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-muted)", marginBottom: "12px" }}>
                {t("info_socials")}
              </p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {settings?.facebook && (
                  <a href={settings.facebook} target="_blank" rel="noreferrer" className="btn btn-outline">
                    Facebook ↗
                  </a>
                )}
                {settings?.instagram && (
                  <a href={settings.instagram} target="_blank" rel="noreferrer" className="btn btn-outline">
                    Instagram ↗
                  </a>
                )}
                {settings?.tiktok && (
                  <a href={settings.tiktok} target="_blank" rel="noreferrer" className="btn btn-outline">
                    TikTok ↗
                  </a>
                )}
              </div>
            </div>
          )}

          {whatsappUrl && (
            <div style={{ marginTop: "30px" }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: "100%", padding: "15px", fontSize: "16px" }}
              >
                <span>💬</span>
                <span>{t("btn_whatsapp")}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}