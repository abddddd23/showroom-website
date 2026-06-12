function CarFilters({ filters, onChange }) {
  function handleChange(event) {
    const { name, value } = event.target;

    onChange({
      ...filters,
      [name]: value,
    });
  }

  return (
    <div className="filters">
      <input
        type="text"
        name="search"
        placeholder="Rechercher marque ou modèle..."
        value={filters.search}
        onChange={handleChange}
      />

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">Tous les statuts</option>
        <option value="disponible">Disponible</option>
        <option value="reservee">Réservée</option>
        <option value="vendue">Vendue</option>
      </select>

      <input
        type="text"
        name="brand"
        placeholder="Marque..."
        value={filters.brand}
        onChange={handleChange}
      />
    </div>
  );
}

export default CarFilters;