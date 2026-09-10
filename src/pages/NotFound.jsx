import React from "react";
import { Link } from "react-router-dom";

export default function NotFound({ t }) {
  return (
    <section className="page" style={{ padding: "80px 0", textAlign: "center" }}>
      <div className="container">
        <h1 style={{ fontSize: "72px", fontWeight: "900", color: "var(--gold)", margin: "0 0 16px" }}>
          404
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "24px" }}>
          Page introuvable.
        </p>
        <Link to="/" className="btn btn-primary">
          {t ? t("back_to_catalog") : "Retour à l'accueil"}
        </Link>
      </div>
    </section>
  );
}