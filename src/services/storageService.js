const STORAGE_KEY = "securehome-bundle-v2";

export function saveBundle(bundle) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ selections: bundle.selections })
    );
    return true;
  } catch (error) {
    console.error("Unable to save bundle:", error);
    return false;
  }
}

export function loadBundle() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error("Unable to load saved bundle:", error);
    return null;
  }
}
