import CryptoJS from "crypto-js";

const SECRET_KEY = import.meta.env.VITE_TOKEN_SECRET || "default_secret_key";

export function saveEncryptedToken(token) {
    const encrypted = CryptoJS.AES.encrypt(token, SECRET_KEY).toString();
    sessionStorage.setItem("auth_token", encrypted);
}

export function getDecryptedToken() {
    const encrypted = sessionStorage.getItem("auth_token");
    if (!encrypted) {
        return null;
    }

    try {
        const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (err) {
        console.error("Error al desencriptar el token", err);
        return null;
    }
}

export function removeToken() {
    sessionStorage.removeItem("auth_token")
}