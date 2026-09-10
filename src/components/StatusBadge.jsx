import React from "react";

export default function StatusBadge({ status, lang = "fr" }) {
  const labels = {
    fr: {
      disponible: "Disponible",
      reservee: "Réservée",
      vendue: "Vendue",
    },
    ar: {
      disponible: "متوفرة",
      reservee: "محجوزة",
      vendue: "بيعت",
    },
  };

  const text = labels[lang]?.[status] || labels.fr[status] || status;

  return (
    <span className={`status-pill ${status}`}>
      <span className="status-indicator">●</span>
      <span>{text}</span>
    </span>
  );
}