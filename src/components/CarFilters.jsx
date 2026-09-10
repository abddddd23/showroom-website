import React from "react";

export default function CarFilters({ filters, onChange, t }) {
  function handleChange(event) {
    const { name, value } = event.target;

    onChange({
      ...filters,
      [name]: value,
    });
  }

  return (
    <div className="filters-wrap">
      {/* Search Input */}
      <div className="filter-input-group">
        <span>🔍</span>
        <input
          type="text"
          name="search"
          placeholder={t("search_placeholder")}
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      {/* Status Selector */}
      <div className="filter-input-group">
        <span>🏷️</span>
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">{t("all_statuses")}</option>
          <option value="disponible">{t("badge_available")}</option>
          <option value="reservee">{t("badge_reserved")}</option>
          <option value="vendue">{t("badge_sold")}</option>
        </select>
      </div>

      {/* Brand Search */}
      <div className="filter-input-group">
        <span>🚗</span>
        <input
          type="text"
          name="brand"
          placeholder={t("all_brands")}
          value={filters.brand}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}