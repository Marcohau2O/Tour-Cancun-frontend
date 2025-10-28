import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, registerUser } from "../services/auth";
import { saveEncryptedToken, getDecryptedToken, removeToken } from "../utils/tokenStorage";
import Swal from "sweetalert2";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loadingSession, setLoadingSession] = useState(true); // ⏳ bandera de carga

  // ✅ Verificar expiración del token
  const isTokenExpired = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp && payload.exp < currentTime;
    } catch {
      return true;
    }
  };

  // 🔄 Restaurar sesión sin cerrar abruptamente
  useEffect(() => {
    const restoreSession = () => {
      const storedToken = getDecryptedToken();
      const storedEmail = sessionStorage.getItem("user_email");

      if (storedToken && storedEmail && !isTokenExpired(storedToken)) {
        setToken(storedToken);
        setUser({ email: storedEmail });
      } else {
        // solo cerrar sesión si realmente hay algo inválido
        removeToken();
        sessionStorage.removeItem("user_email");
      }
      setLoadingSession(false); // ya terminó de verificar
    };

    restoreSession();
  }, []);

  // ✅ Login
  const login = async (email, password) => {
    try {
      const data = await loginUser(email, password);
      if (data?.access_token) {
        const token = data.access_token;
        const userData = { email };

        saveEncryptedToken(token);
        sessionStorage.setItem("user_email", email);
        setUser(userData);
        setToken(token);

        Swal.fire({
          icon: "success",
          title: "¡Login exitoso!",
          timer: 1500,
          showConfirmButton: false,
        });
        return true;
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Correo o contraseña incorrectos",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.response?.data?.detail || "Algo salió mal",
      });
    }
    return false;
  };

  // ✅ Registro
  const register = async (email, password) => {
    try {
      const data = await registerUser(email, password);
      if (data?.id) {
        Swal.fire({
          icon: "success",
          title: "Registro exitoso",
          text: "Ahora puedes iniciar sesión",
        });
        return await login(email, password);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "No se pudo registrar",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.response?.data?.detail || "Algo salió mal",
      });
    }
    return false;
  };

  // ✅ Logout (con modo silencioso opcional)
  const logout = (silent = false) => {
    setUser(null);
    setToken(null);
    removeToken();
    sessionStorage.removeItem("user_email");
    sessionStorage.removeItem("visitedPlaces");

    if (!silent) {
      Swal.fire({
        icon: "success",
        title: "Has cerrado sesión",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  // 🕒 Verificación periódica del token
  useEffect(() => {
    const interval = setInterval(() => {
      const currentToken = getDecryptedToken();
      if (currentToken && isTokenExpired(currentToken)) {
        logout(true);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // ⏳ Mientras se carga la sesión, no renderizamos nada
  if (loadingSession) {
    return (
      <div className="flex items-center justify-center h-screen bg-blue-50 text-blue-600">
        Verificando sesión...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}