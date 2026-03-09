import React, { useState, useEffect } from "react";
import { Preferences } from "../types";
import { getPreferences, savePreferences, clearSessions } from "../lib/storage";

interface SettingsProps {
  onNavigate: (route: "home" | "insights") => void;
}

function Toggle({ value, onChange }: { value: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className={`toggle ${value ? "active" : ""}`} onClick={() => onChange(!value)}>
      <div className="toggle-handle" />
    </div>
  );
}

export function Settings({ onNavigate }: SettingsProps) {
  const [prefs, setPrefs] = useState<Preferences>(getPreferences());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  const handleReset = () => {
    clearSessions();
    setShowResetConfirm(false);
  };

  return (
    <>
      <div className="header">
        <button className="btn btn-icon header-back" onClick={() => onNavigate("home")}>
          ←
        </button>
        <div className="header-title">Settings</div>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <div className="settings-section-title">Preferences</div>
          
          <div className="setting-item">
            <div className="setting-label">
              <div className="setting-label-title">Haptics</div>
              <div className="setting-label-desc">Vibration feedback (web placeholder)</div>
            </div>
            <Toggle
              value={prefs.hapticsEnabled}
              onChange={(value) => setPrefs({ ...prefs, hapticsEnabled: value })}
            />
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <div className="setting-label-title">Ambient sound</div>
              <div className="setting-label-desc">Background audio (web placeholder)</div>
            </div>
            <Toggle
              value={prefs.soundEnabled}
              onChange={(value) => setPrefs({ ...prefs, soundEnabled: value })}
            />
          </div>
        </div>

        <div className="settings-section">
          <div className="settings-section-title">Session length</div>
          <div className="segmented-control">
            {([1, 1.5, 2] as const).map((mult) => (
              <button
                key={mult}
                className={`segmented-option ${prefs.lengthMultiplier === mult ? "active" : ""}`}
                onClick={() => setPrefs({ ...prefs, lengthMultiplier: mult })}
              >
                {mult}x
              </button>
            ))}
          </div>
        </div>

        <div className="settings-section">
          <button className="btn btn-secondary reset-button" onClick={() => setShowResetConfirm(true)}>
            Reset data
          </button>
        </div>
      </div>

      {showResetConfirm && (
        <div className="modal-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">Reset all data?</div>
            <div className="modal-text">This will permanently delete all your session history. This cannot be undone.</div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

