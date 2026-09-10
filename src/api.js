const API_URL = import.meta.env.VITE_API_URL || "https://showroom-backend-20zr.onrender.com/api";

export async function getCars(filters = {}) {
  const params = new URLSearchParams();

  if (filters.search) params.append("search", filters.search);
  if (filters.status) params.append("status", filters.status);
  if (filters.brand) params.append("brand", filters.brand);

  const response = await fetch(`${API_URL}/cars?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des voitures");
  }

  return response.json();
}

export async function getCarById(id) {
  const response = await fetch(`${API_URL}/cars/${id}`);

  if (!response.ok) {
    throw new Error("Voiture introuvable");
  }

  return response.json();
}

export async function getSettings() {
  const response = await fetch(`${API_URL}/settings`);

  if (!response.ok) {
    throw new Error("Erreur chargement contact");
  }

  return response.json();
}

export async function createReservation(data) {
  const response = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Erreur lors de la réservation");
  }

  return response.json();
}