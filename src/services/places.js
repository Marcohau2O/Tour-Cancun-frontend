import api from "./api"

export async function getPlaces() {
    try {
        const res = await api.get("/places/");
        return res.data;
    } catch (err) {
        console.error("Error de obtener lugares:", err.response?.data || err);
        return null;
    }
}

export async function getPlaceById(id) {
    try {
        const res = await api.get(`/places/${id}`);
        return res.data;
    } catch (err) {
        console.error("Erro al obtener lugar:", err.response?.data || err)
    }
}