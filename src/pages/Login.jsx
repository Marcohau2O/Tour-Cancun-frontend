import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Loader from "../components/Loader";

export default function Login() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();
    const success = await login(email, password);
    setLoading(false)
    if (success) navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-cyan-50">
    <form
      className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-80 relative"
      onSubmit={handleSubmit}
    >
      {loading && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-2xl z-10">
          <Loader />
        </div>
      )}

      <h2 className="text-3xl font-extrabold mb-6 text-center text-blue-700">
        {t("login_title")}
      </h2>

      <input
        type="email"
        placeholder={t("email")}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-cyan-300 p-3 w-full rounded-xl mb-4 transition shadow-sm"
      />

      <input
        type="password"
        placeholder={t("password")}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-cyan-300 p-3 w-full rounded-xl mb-6 transition shadow-sm"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white w-full p-3 rounded-xl hover:bg-cyan-500 font-semibold transition shadow-md"
      >
        {t("login_button")}
      </button>

      <p className="text-sm text-center mt-4 text-gray-700">
        {t("no_account")}{" "}
        <a href="/register" className="text-blue-600 font-medium hover:underline">
          {t("register_button")}
        </a>
      </p>
    </form>
  </div>
  );
}
