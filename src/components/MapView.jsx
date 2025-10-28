import { useEffect, useRef, useState } from "react";
import { GoogleMap, Marker, Circle, useJsApiLoader } from "@react-google-maps/api";
import Swal from "sweetalert2";
import useGeoLocation from "../hooks/useGeoLocation";
import { getDistanceKm } from "../utils/distance";
import Loader from "./Loader";

export default function MapView({ places, user }) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
  });

  const { location, error } = useGeoLocation(!!user);
  const [visited, setVisited] = useState([]);
  const mapRef = useRef(null);

  // Centrar el mapa en la ubicación del usuario
  useEffect(() => {
    if (mapRef.current && location) {
      mapRef.current.panTo(location);
      mapRef.current.setZoom(13);
    }
  }, [location]);

  
  useEffect(() => {
    if (!user || !location) return;

    const storedVisited = JSON.parse(sessionStorage.getItem("visitedPlaces")) || [];

    places.forEach((p) => {
      const dist = getDistanceKm(location.lat, location.lng, p.coords.lat, p.coords.lng);

      if (dist <= 5 && !storedVisited.includes(p.id) && !visited.includes(p.id)) {
        setVisited((prev) => [...prev, p.id]);

        sessionStorage.setItem("visitedPlaces", JSON.stringify([...storedVisited, p.id]));

        Swal.fire({
          title: `🏖️ Estás cerca de ${p.name}`,
          text: "¡Acércate y explora este lugar!",
          imageUrl: p.image,
          imageWidth: 320,
          imageHeight: 180,
          showCancelButton: true,
          confirmButtonText: "Ver detalles",
          cancelButtonText: "Cerrar",
          confirmButtonColor: "#0ea5e9",
          cancelButtonColor: "#94a3b8",
          backdrop: `
            rgba(14, 165, 233,0.4)
            url("https://i.gifer.com/7efs.gif")
            left top
            no-repeat
          `,
        }).then((r) => {
          if (r.isConfirmed) {
            window.location.href = `/place/${p.id}`;
          }
        });
      }
    });
  }, [location]);

  if (!isLoaded) return;
  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

  return (
    <GoogleMap
      onLoad={(map) => (mapRef.current = map)}
      center={location || { lat: 21.1619, lng: -86.8515 }}
      zoom={user ? 13 : 10}
      mapContainerStyle={{ width: "100%", height: "100%" }}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: false,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#f5f5f5" }] },
          { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#f5f5f5" }] },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#a0e0ff" }],
          },
          {
            featureType: "poi.park",
            elementType: "geometry",
            stylers: [{ color: "#c8f7c5" }],
          },
        ],
      }}
    >
      {places.map((p) => (
        <Marker
          key={p.id}
          position={p.coords}
          title={p.name}
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
          }}
        />
      ))}

      {user && location && (
        <>
          <Marker
            position={location}
            title="Tu ubicación"
            icon={{
              url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
            }}
          />
          <Circle
            center={location}
            radius={5000} // 5km
            options={{
              fillColor: "#0ea5e933",
              strokeColor: "#0ea5e9",
              strokeOpacity: 0.6,
              fillOpacity: 0.15,
              strokeWeight: 2,
            }}
          />
        </>
      )}
    </GoogleMap>
  );
}
