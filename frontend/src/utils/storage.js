export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function makeId(prefix) {
  const rand = Math.random().toString(16).slice(2, 10).toUpperCase();
  const time = Date.now().toString(16).slice(-6).toUpperCase();
  return `${prefix}-${time}${rand}`;
}
