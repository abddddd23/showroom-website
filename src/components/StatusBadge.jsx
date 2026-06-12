function StatusBadge({ status }) {
  const labels = {
    disponible: "DISPONIBLE",
    reservee: "RÉSERVÉE",
    vendue: "VENDUE",
  };

  return (
    <span className={`status-badge ${status}`}>
      {labels[status] || status}
    </span>
  );
}

export default StatusBadge;