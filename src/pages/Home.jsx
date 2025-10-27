import MapView from "../components/MapView";
import PlaceCard from "../components/PlaceCard";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { getPlaces } from "../services/places";
import { useAuth } from "../context/AuthContext";

export default function Home()
 {
  const { user } = useAuth();
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      const data = await getPlaces();
      if (data) setPlaces(data);
    };
    fetchPlaces();
  }, []);

  const { t } = useTranslation()
  return (
    <div className="flex flex-col md:flex-row h-screen bg-gradient-to-br from-blue-100 to-cyan-50">
      {/* Sidebar con lista de lugares */}
      <div className="w-full md:w-1/3 overflow-y-auto p-6 bg-white/90 backdrop-blur-md shadow-lg">
        <h1 className="text-2xl font-extrabold mb-6 text-blue-700">
          {t("places_title")}
        </h1>

        <div className="space-y-4">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </div>

      {/* Mapa */}
      <div className="flex-1 relative">
        <MapView places={places} user={user} />
      </div>
    </div>
  );
}
