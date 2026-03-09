import React, { useEffect, useState } from "react";
import { Phase, TechniqueType } from "../types";
import { getTechniqueByType } from "../lib/techniques";

interface BreathingOrbProps {
  phase: Phase | null;
  remainingSec: number;
  techniqueType?: TechniqueType;
}

export function BreathingOrb({ phase, remainingSec, techniqueType = "calming" }: BreathingOrbProps) {
  const [scale1, setScale1] = useState(1);
  const [scale2, setScale2] = useState(1);
  const [scale3, setScale3] = useState(1);

  const technique = getTechniqueByType(techniqueType);

  useEffect(() => {
    if (!phase) {
      setScale1(1);
      setScale2(1);
      setScale3(1);
      return;
    }

    const duration = phase.seconds;
    let targetScale = 1;
    
    if (phase.type === "inhale") {
      targetScale = 1.2;
    } else if (phase.type === "exhale") {
      targetScale = 0.8;
    }
    // Hold phases - keep current scale

    setScale1(targetScale);
    setScale2(targetScale * 0.9);
    setScale3(targetScale * 0.85);
  }, [phase?.type, phase?.seconds]);

  return (
    <div className="breathing-orb-container">
      <div className="breathing-orbs">
        <div
          className="breathing-orb breathing-orb-1"
          style={{
            "--scale-1": scale1,
            "--tech-color": technique.color,
            "--tech-color-light": technique.colorLight,
            "--tech-color-dark": technique.colorDark,
            transitionDuration: `${phase?.seconds || 0}s`,
          } as React.CSSProperties}
        />
        <div
          className="breathing-orb breathing-orb-2"
          style={{
            "--scale-2": scale2,
            "--tech-color": technique.color,
            "--tech-color-light": technique.colorLight,
            "--tech-color-dark": technique.colorDark,
            transitionDuration: `${phase?.seconds || 0}s`,
          } as React.CSSProperties}
        />
        <div
          className="breathing-orb breathing-orb-3"
          style={{
            "--scale-3": scale3,
            "--tech-color": technique.color,
            "--tech-color-light": technique.colorLight,
            "--tech-color-dark": technique.colorDark,
            transitionDuration: `${phase?.seconds || 0}s`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

