import { Preferences, SessionRecord, StoredData } from "../types";

const STORAGE_KEY = "deepCalmData";
const CURRENT_VERSION = 1;

const defaultPreferences: Preferences = {
  hapticsEnabled: false,
  soundEnabled: false,
  lengthMultiplier: 1,
};

function getStoredData(): StoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        version: CURRENT_VERSION,
        preferences: defaultPreferences,
        sessions: [],
      };
    }
    const parsed = JSON.parse(raw);
    // Migration: ensure version and defaults
    return {
      version: parsed.version || CURRENT_VERSION,
      preferences: {
        ...defaultPreferences,
        ...parsed.preferences,
      },
      sessions: parsed.sessions || [],
    };
  } catch (error) {
    console.error("Failed to load stored data:", error);
    return {
      version: CURRENT_VERSION,
      preferences: defaultPreferences,
      sessions: [],
    };
  }
}

export function getPreferences(): Preferences {
  return getStoredData().preferences;
}

export function savePreferences(prefs: Preferences): void {
  const data = getStoredData();
  data.preferences = prefs;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save preferences:", error);
  }
}

export function getSessions(): SessionRecord[] {
  return getStoredData().sessions;
}

export function saveSession(session: SessionRecord): void {
  const data = getStoredData();
  data.sessions.push(session);
  // Keep only last 100 sessions
  if (data.sessions.length > 100) {
    data.sessions = data.sessions.slice(-100);
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save session:", error);
  }
}

export function clearSessions(): void {
  const data = getStoredData();
  data.sessions = [];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to clear sessions:", error);
  }
}

