import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ lang, setLang, t, settings }) {
  const showroomName = settings?.showroom_name || "Showroom Auto";
  const whatsappNumber = settings?.whatsapp?.replace(/[^0-9]/g, "");

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <div className="logo-badge">S</div>
          <div className="logo-text">
            <span>{showroomName}</span>
            <span>{lang === "ar" ? "سيارات مضمونة" : "Automobiles"}</span>
          </div>
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {t("nav_home")}
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {t("nav_contact")}
          </NavLink>
        </nav>

        <div className="nav-actions">
          {/* Language Switcher */}
          <div className="lang-switch">
            <button
              type="button"
              className={`lang-btn ${lang === "fr" ? "active" : ""}`}
              onClick={() => setLang("fr")}
            >
              FR
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === "ar" ? "active" : ""}`}
              onClick={() => setLang("ar")}
            >
              عربي
            </button>
          </div>

          {/* Quick WhatsApp Contact */}
          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-nav-btn"
              title="WhatsApp"
            >
              <span>💬</span>
              <span>WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}