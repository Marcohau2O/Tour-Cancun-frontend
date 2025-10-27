import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPlaceById } from "../services/places";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import Loader from "../components/Loader";
import PlaceChatBot from "../components/PlaceChatBot";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import imagePlaces from "../data/imagePlaces.json";

export default function PlaceDetail() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [images, setImages] = useState([]);
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
  });

  useEffect(() => {
    const fetchPlace = async () => {
      const data = await getPlaceById(id);
      setPlace(data);

      // Cargar imágenes desde JSON
      const placeImages = imagePlaces.find(p => p.placeId === Number(id));
      if (placeImages) setImages(placeImages.images.map(img => img.image));
    };
    fetchPlace();
  }, [id]);

  if (!place) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Lugar no encontrado</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          ← Volver
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-64px)] bg-gradient-to-br from-blue-100 to-cyan-50">
      {/* Panel de detalles e imágenes */}
      <div className="md:w-1/2 p-8 overflow-y-auto bg-white/90 backdrop-blur-md shadow-lg">
        <h1 className="text-3xl font-extrabold mb-4 text-blue-700">{place.name}</h1>
        <p className="text-gray-700 mb-6">{place.description}</p>

        {/* Slider de imágenes */}
        {images.length > 0 && (
          <Slider
            dots
            infinite
            speed={500}
            slidesToShow={1}
            slidesToScroll={1}
            className="mb-6 rounded-lg overflow-hidden shadow-lg"
          >
            {images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${place.name} ${i + 1}`}
                className="w-full h-64 object-cover"
              />
            ))}
          </Slider>
        )}

        <Link
          to="/"
          className="inline-block mt-4 text-blue-600 font-semibold hover:underline"
        >
          ← Volver a la lista
        </Link>
      </div>

      {/* Mapa y chatbot */}
      <div className="flex-1 relative">
        {!isLoaded ? (
          <Loader />
        ) : (
          <GoogleMap
            center={place.coords}
            zoom={15}
            mapContainerStyle={{ width: "100%", height: "100%" }}
          >
            <Marker position={place.coords} title={place.name} />
          </GoogleMap>
        )}

        {/* <div className="absolute bottom-6 right-6 z-50">
          <PlaceChatBot place={place} />
        </div> */}
      </div>
    </div>
  );
}
