import { useEffect, useState } from "react";
import { getCars } from "../api.js";
import CarCard from "../components/CarCard.jsx";
import CarFilters from "../components/CarFilters.jsx";

function Home() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    brand: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCars() {
      try {
        setLoading(true);
        setError("");

        const data = await getCars(filters);
        setCars(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, [filters]);

  return (
    <section className="page">
      <div className="container">
        <div className="hero">
          <h1>Trouvez votre prochaine voiture</h1>
          <p>
            Découvrez les voitures disponibles, réservées et vendues par notre
            showroom.
          </p>
        </div>

        <CarFilters filters={filters} onChange={setFilters} />

        {loading && <p className="message">Chargement des voitures...</p>}

        {error && <p className="message error">{error}</p>}

        {!loading && !error && cars.length === 0 && (
          <p className="message">Aucune voiture trouvée.</p>
        )}

        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;