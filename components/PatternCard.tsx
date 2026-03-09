import React from "react";
import { Pattern } from "../types";

interface PatternCardProps {
  pattern: Pattern;
  durationSec: number;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function PatternCard({ pattern, durationSec }: PatternCardProps) {
  const parts: string[] = [];
  if (pattern.inhaleSec > 0) parts.push(`Inhale ${pattern.inhaleSec}`);
  if (pattern.hold1Sec > 0) parts.push(`Hold ${pattern.hold1Sec}`);
  if (pattern.exhaleSec > 0) parts.push(`Exhale ${pattern.exhaleSec}`);
  if (pattern.hold2Sec > 0) parts.push(`Hold ${pattern.hold2Sec}`);

  return (
    <div className="card pattern-card">
      <div className="card-title">{pattern.name}</div>
      <div className="card-subtitle">{formatDuration(durationSec)}</div>
      <div className="pattern-breakdown">
        {parts.map((part, idx) => (
          <span key={idx} className="pattern-breakdown-item">
            {part}
          </span>
        ))}
      </div>
    </div>
  );
}

