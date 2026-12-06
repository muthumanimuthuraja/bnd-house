export function readPreference(key) {
  try {
    return JSON.parse(localStorage.getItem(`bnd-arena:${key}`));
  } catch {
    return null;
  }
}

export function writePreference(key, value) {
  try {
    localStorage.setItem(`bnd-arena:${key}`, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
