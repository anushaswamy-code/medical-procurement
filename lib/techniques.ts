import { StressLevel, Technique, TechniqueType } from "../types";

export const TECHNIQUES: Record<TechniqueType, Technique> = {
  calming: {
    type: "calming",
    name: "Calming",
    description: "Gentle breathing to soothe and relax",
    color: "#10B981", // Green
    colorLight: "#D1FAE5",
    colorDark: "#059669",
    recommendedFor: [4, 5],
  },
  energizing: {
    type: "energizing",
    name: "Energizing",
    description: "Invigorating breath to boost energy",
    color: "#F59E0B", // Yellow/Amber
    colorLight: "#FEF3C7",
    colorDark: "#D97706",
    recommendedFor: [1, 2],
  },
  performance: {
    type: "performance",
    name: "Performance",
    description: "Focused breathing for peak performance",
    color: "#EC4899", // Pink
    colorLight: "#FCE7F3",
    colorDark: "#DB2777",
    recommendedFor: [2, 3],
  },
  health: {
    type: "health",
    name: "Health",
    description: "Balanced breathing for overall wellness",
    color: "#8B5CF6", // Purple
    colorLight: "#EDE9FE",
    colorDark: "#7C3AED",
    recommendedFor: [1, 2, 3],
  },
  focus: {
    type: "focus",
    name: "Focus",
    description: "Steady rhythm to enhance concentration",
    color: "#3B82F6", // Blue
    colorLight: "#DBEAFE",
    colorDark: "#2563EB",
    recommendedFor: [2, 3, 4],
  },
};

export function getRecommendedTechniques(stressLevel: StressLevel): Technique[] {
  const allTechniques = Object.values(TECHNIQUES);
  return allTechniques.filter((tech) => tech.recommendedFor.includes(stressLevel));
}

export function getPrimaryTechnique(stressLevel: StressLevel): Technique {
  // Primary recommendation based on stress level
  switch (stressLevel) {
    case 5:
    case 4:
      return TECHNIQUES.calming;
    case 3:
      return TECHNIQUES.focus;
    case 2:
      return TECHNIQUES.performance;
    case 1:
      return TECHNIQUES.energizing;
    default:
      return TECHNIQUES.health;
  }
}

export function getTechniqueByType(type: TechniqueType): Technique {
  return TECHNIQUES[type];
}

