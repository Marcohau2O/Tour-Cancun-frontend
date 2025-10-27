import { useLanguage } from "../context/LanguageContext";
import { Globe2 } from "lucide-react";

export default function LanguageSelector() {
  const { lang, changeLanguage } = useLanguage();

  return (
    <div className="relative group">
      {/* Ícono decorativo */}
      <Globe2 className="absolute left-3 top-1/2 -translate-y-1/2 text-white/90 w-5 h-5 pointer-events-none" />

      <select
        value={lang}
        onChange={(e) => changeLanguage(e.target.value)}
        className="appearance-none bg-white/15 text-white pl-9 pr-8 py-1.5 rounded-full font-medium border border-white/20
                   focus:outline-none focus:ring-2 focus:ring-cyan-300 hover:bg-white/25 transition cursor-pointer backdrop-blur-md"
      >
        <option value="es" className="text-black">
          🇲🇽 Español
        </option>
        <option value="en" className="text-black">
          🇺🇸 English
        </option>
        <option value="fr" className="text-black">
          🇫🇷 Français
        </option>
      </select>

      {/* Flecha decorativa */}
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 pointer-events-none">
        ▾
      </span>
    </div>
  );
}
