import { StressLevel, PatternKey, Pattern, Phase, TechniqueType } from "../types";

const PATTERNS: Record<PatternKey, Pattern> = {
  quick_reset: {
    key: "quick_reset",
    name: "Quick Reset",
    techniqueType: "calming",
    inhaleSec: 4,
    hold1Sec: 0,
    exhaleSec: 6,
    hold2Sec: 0,
    baseDurationSec: 120, // 2:00
  },
  downshift: {
    key: "downshift",
    name: "Downshift",
    techniqueType: "calming",
    inhaleSec: 4,
    hold1Sec: 2,
    exhaleSec: 6,
    hold2Sec: 0,
    baseDurationSec: 180, // 3:00
  },
  steady_calm: {
    key: "steady_calm",
    name: "Steady Calm",
    techniqueType: "focus",
    inhaleSec: 4,
    hold1Sec: 2,
    exhaleSec: 6,
    hold2Sec: 2,
    baseDurationSec: 240, // 4:00
  },
  even_breath: {
    key: "even_breath",
    name: "Even Breath",
    techniqueType: "performance",
    inhaleSec: 4,
    hold1Sec: 2,
    exhaleSec: 4,
    hold2Sec: 2,
    baseDurationSec: 240, // 4:00
  },
  deep_settle: {
    key: "deep_settle",
    name: "Deep Settle",
    techniqueType: "energizing",
    inhaleSec: 5,
    hold1Sec: 2,
    exhaleSec: 7,
    hold2Sec: 2,
    baseDurationSec: 300, // 5:00
  },
};

export function getRecommendedPattern(stressLevel: StressLevel): Pattern {
  switch (stressLevel) {
    case 5:
      return PATTERNS.quick_reset;
    case 4:
      return PATTERNS.downshift;
    case 3:
      return PATTERNS.steady_calm;
    case 2:
      return PATTERNS.even_breath;
    case 1:
      return PATTERNS.deep_settle;
    default:
      return PATTERNS.steady_calm;
  }
}

export function getScaledDurationSec(baseDurationSec: number, multiplier: 1 | 1.5 | 2): number {
  return Math.round(baseDurationSec * multiplier);
}

export function buildPhaseSequence(pattern: Pattern): Phase[] {
  const phases: Phase[] = [];
  
  if (pattern.inhaleSec > 0) {
    phases.push({ label: "Breathe in", seconds: pattern.inhaleSec, type: "inhale" });
  }
  
  if (pattern.hold1Sec > 0) {
    phases.push({ label: "Hold", seconds: pattern.hold1Sec, type: "hold1" });
  }
  
  if (pattern.exhaleSec > 0) {
    phases.push({ label: "Breathe out", seconds: pattern.exhaleSec, type: "exhale" });
  }
  
  if (pattern.hold2Sec > 0) {
    phases.push({ label: "Hold", seconds: pattern.hold2Sec, type: "hold2" });
  }
  
  return phases;
}

export function nextPhaseIndex(currentIndex: number, phaseSequence: Phase[]): number {
  return (currentIndex + 1) % phaseSequence.length;
}

export function getPatternByKey(key: PatternKey): Pattern {
  return PATTERNS[key];
}

export function getPatternsByTechnique(techniqueType: string): Pattern[] {
  return Object.values(PATTERNS).filter((p) => p.techniqueType === techniqueType);
}

export function getAllPatterns(): Pattern[] {
  return Object.values(PATTERNS);
}

