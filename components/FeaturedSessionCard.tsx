import React from "react";
import { Technique, Pattern } from "../types";
import { getTechniqueByType } from "../lib/techniques";

interface FeaturedSessionCardProps {
  pattern: Pattern;
  technique: Technique;
  durationSec: number;
  tags: string[];
  onClick: () => void;
  isLarge?: boolean;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  return `${mins} min`;
}

export function FeaturedSessionCard({ 
  pattern, 
  technique, 
  durationSec, 
  tags, 
  onClick,
  isLarge = false 
}: FeaturedSessionCardProps) {
  const tech = getTechniqueByType(technique.type);
  
  return (
    <div
      className={`featured-session-card ${isLarge ? "large" : ""}`}
      onClick={onClick}
      style={{
        "--tech-color": tech.color,
        "--tech-color-light": tech.colorLight,
        "--tech-color-dark": tech.colorDark,
      } as React.CSSProperties}
    >
      <div className="featured-card-visual">
        <div className="featured-blob blob-1" />
        <div className="featured-blob blob-2" />
        <div className="featured-blob blob-3" />
      </div>
      <div className="featured-card-content">
        <div className="featured-card-title">{pattern.name}</div>
        {isLarge && (
          <div className="featured-card-duration">{formatDuration(durationSec)}</div>
        )}
        {!isLarge && tags.length > 0 && (
          <div className="featured-card-tags">
            {tags.map((tag, idx) => (
              <span key={idx} className="featured-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
      <button className="featured-play-button" onClick={(e) => { e.stopPropagation(); onClick(); }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
        </svg>
      </button>
    </div>
  );
}

