const crypto = require("crypto");

// Dirección pública de la web. Se puede cambiar con una variable, pero no hace falta cargarla.
const DEFAULT_SITE_URL = "https://sinergia-metodo-preview.vercel.app";

const clean = (url) => String(url || "").replace(/\/$/, "");

module.exports = {
  siteUrl() { return clean(process.env.SINERGIA_SITE_URL || DEFAULT_SITE_URL); },
  apiUrl() { return clean(process.env.SINERGIA_API_BASE_URL || process.env.SINERGIA_SITE_URL || DEFAULT_SITE_URL); },
  // Clave para firmar los links de descarga. Si no se carga una propia, se deriva del token de Mercado Pago.
  downloadSecret() {
    if (process.env.SINERGIA_DOWNLOAD_SECRET) return process.env.SINERGIA_DOWNLOAD_SECRET;
    if (!process.env.MP_ACCESS_TOKEN) return "";
    return crypto.createHash("sha256").update("sinergia-descargas:" + process.env.MP_ACCESS_TOKEN).digest("base64url");
  }
};
