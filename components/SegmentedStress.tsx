import React from "react";
import { StressLevel } from "../types";

interface SegmentedStressProps {
  value: StressLevel;
  onChange: (value: StressLevel) => void;
}

const STRESS_LABELS: Record<StressLevel, string> = {
  1: "Calm",
  2: "A little tense",
  3: "Stressed",
  4: "Very stressed",
  5: "Overwhelmed",
};

export function SegmentedStress({ value, onChange }: SegmentedStressProps) {
  return (
    <div className="segmented-control">
      {(Object.keys(STRESS_LABELS) as Array<keyof typeof STRESS_LABELS>).map((level) => (
        <button
          key={level}
          className={`segmented-option ${value === level ? "active" : ""}`}
          onClick={() => onChange(level)}
        >
          {STRESS_LABELS[level]}
        </button>
      ))}
    </div>
  );
}

