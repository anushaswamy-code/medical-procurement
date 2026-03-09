import React from "react";
import { Technique } from "../types";

interface TechniqueCardProps {
  technique: Technique;
  durationSec: number;
  isRecommended?: boolean;
  onClick?: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export function TechniqueCard({ technique, durationSec, isRecommended, onClick }: TechniqueCardProps) {
  return (
    <div
      className={`technique-card ${isRecommended ? "recommended" : ""} ${onClick ? "clickable" : ""}`}
      onClick={onClick}
      style={{
        "--tech-color": technique.color,
        "--tech-color-light": technique.colorLight,
        "--tech-color-dark": technique.colorDark,
      } as React.CSSProperties}
    >
      <div className="technique-visual">
        <div className="technique-blob blob-1" />
        <div className="technique-blob blob-2" />
        <div className="technique-blob blob-3" />
      </div>
      <div className="technique-info">
        <div className="technique-name">{technique.name}</div>
        <div className="technique-duration">{formatDuration(durationSec)}</div>
      </div>
      {isRecommended && <div className="technique-badge">Recommended</div>}
    </div>
  );
}

