import { useNavigate } from "react-router";
import PlaceCard from "../components/cards/PlaceCard";
import { useState, useEffect } from "react";
import { getPlaces } from "../services/PlaceService";
import PlaceCardSkeleton from "./../components/skeletons/PlaceCardSkeleton";
import ErrorCard from "../components/cards/ErrorCard";

const Home = () => {
  const navigate = useNavigate();
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleOnclick = (id) => {
    navigate(`/place-detail/${id}`);
  };

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);
        const data = await getPlaces();
        setPlaces(data);
      } catch (err) {
        setError("No se pudieron cargar los lugares");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, []);

  return (
    <div className="bg-gray-50 px-6 py-10">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-gray-800">Explora lugares</h1>
        <p className="text-gray-500 mt-2">
          Encuentra y comparte experiencias increíbles
        </p>
      </div>

      {error && (
        <div className="mt-10 flex justify-center items-center">
          <ErrorCard
            title={"Ocurrió un error"}
            description={
              "No se pudo cargar los lugares. Intenta nuevamente más tarde."
            }
          />
        </div>
      )}

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <PlaceCardSkeleton key={i} />
          ))}

        {!loading &&
          !error &&
          places.map((place, index) => (
            <PlaceCard
              key={index}
              name={place.name}
              category={place.category}
              city={place.city}
              country={place.country}
              // img={place.image}
              onClick={() => handleOnclick(place.id)}
            />
          ))}
      </div>
    </div>
  );
};

export default Home;
