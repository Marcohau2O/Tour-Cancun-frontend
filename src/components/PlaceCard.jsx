import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function PlaceCard({ place }) {
  const { t } = useTranslation()
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 mb-4 hover:shadow-2xl transition transform hover:-translate-y-1">
      <h2 className="font-bold text-xl mb-2 text-blue-700">{place.name}</h2>
      <p className="text-gray-600 text-sm mb-3">{place.description}</p>
      <Link
        to={`/place/${place.id}`}
        className="text-cyan-600 font-semibold hover:underline hover:text-cyan-500 transition"
      >
        {t("see_details")} →
      </Link>
    </div>
  );
}
