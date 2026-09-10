import React from "react";

export default function Footer({ t, settings }) {
  const showroomName = settings?.showroom_name || "Showroom Auto";

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <strong>{showroomName}</strong>
          <p>{t("footer_tagline")}</p>
        </div>

        <div className="footer-copy">
          <p>
            © {new Date().getFullYear()} {showroomName}. {t("footer_rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}