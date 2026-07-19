export const THEMES = [
    { id: "ocean", label: "Ocean", swatch: ["#0891b2", "#22c55e", "#eef6f9"] },
    { id: "coffee", label: "Coffee", swatch: ["#8a5a2b", "#4d7c2f", "#f4ece2"] },
    { id: "mint", label: "Mint", swatch: ["#0d9488", "#16a34a", "#ecfaf3"] },
    { id: "midnight", label: "Midnight", swatch: ["#22d3ee", "#22c55e", "#0b0f12"] },
];
const STORAGE_KEY = "sv-theme";
export const DEFAULT_THEME = "ocean";
const VALID = new Set(THEMES.map((t) => t.id));
export function getStoredTheme() {
    try {
        const v = localStorage.getItem(STORAGE_KEY);
        if (v && VALID.has(v))
            return v;
    }
    catch {
        /* ignore */
    }
    return DEFAULT_THEME;
}
export function applyTheme(id) {
    document.documentElement.dataset.theme = id;
    try {
        localStorage.setItem(STORAGE_KEY, id);
    }
    catch {
        /* ignore */
    }
}
