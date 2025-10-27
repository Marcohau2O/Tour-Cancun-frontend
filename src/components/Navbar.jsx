import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "react-i18next";
import { LogOut, LogIn, User } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t } = useTranslation();

  return (
    <nav className="bg-gradient-to-r from-cyan-500 via-blue-500 to-blue-600 text-white flex justify-between items-center px-6 py-3 shadow-lg backdrop-blur-md border-b border-white/20">
      {/* Logo / Título */}
      <Link
        to="/"
        className="text-2xl font-extrabold tracking-wide flex items-center gap-2 hover:opacity-90 transition"
      >
        🌴 <span className="font-serif italic drop-shadow-sm">{t("app_name")}</span>
      </Link>

      {/* Controles derechos */}
      <div className="flex items-center gap-5">
        <LanguageSelector />

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
              <User className="w-4 h-4 text-white/90" />
              <span className="text-sm font-medium">{user.email}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-white text-blue-700 px-4 py-1.5 rounded-full font-semibold hover:bg-blue-50 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>{t("logout")}</span>
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 bg-white text-blue-700 px-4 py-1.5 rounded-full font-semibold hover:bg-blue-50 transition"
          >
            <LogIn className="w-4 h-4" />
            <span>{t("login_title")}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
