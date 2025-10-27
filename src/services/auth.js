import api from "./api";

export async function loginUser(email, password) {
  try {
    const res = await api.post("/users/login", { email, password });
    return res.data;
  } catch (err) {
    console.error("Error de login:", err.response?.data || err);
    return null;
  }
}

export async function registerUser(email, password) {
  try {
    const res = await api.post("/users/register", { email, password });
    return res.data;
  } catch (err) {
    console.error("Error de registro:", err.response?.data || err);
    return null;
  }
}
