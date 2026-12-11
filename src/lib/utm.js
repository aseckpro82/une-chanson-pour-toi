// Capture des paramètres de campagne (UTM) à l'arrivée sur le site,
// pour les associer à la commande et relire les ventes par publicité.

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const STORAGE_KEY = "ucpt_utm";

export function captureUtms() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 200);
    });
    if (Object.keys(found).length > 0) {
      found.landing_page = window.location.pathname;
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
    }
  } catch {
    // Le stockage peut être indisponible (navigation privée) : sans gravité.
  }
}

export function readUtms() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const result = {};
    [...UTM_KEYS, "landing_page"].forEach((key) => {
      if (typeof parsed[key] === "string" && parsed[key]) result[key] = parsed[key];
    });
    return result;
  } catch {
    return {};
  }
}
