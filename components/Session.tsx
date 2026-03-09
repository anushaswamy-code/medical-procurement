import React, { useState, useEffect, useRef } from "react";
import { Pattern, Phase } from "../types";
import { buildPhaseSequence, nextPhaseIndex } from "../lib/breathingEngine";
import { saveSession } from "../lib/storage";
import { BreathingOrb } from "./BreathingOrb";
import { NoseIcon, MouthIcon } from "./BreathingIcons";

interface SessionProps {
  stressLevel: number;
  pattern: Pattern;
  totalDurationSec: number;
  onComplete: (completed: boolean, navigateToInsights?: boolean) => void;
  onBack: () => void;
}

interface CompletionPanelProps {
  onDone: () => void;
  onViewInsights: () => void;
}

function CompletionPanel({ onDone, onViewInsights }: CompletionPanelProps) {
  return (
    <div className="completion-panel">
      <h2 className="completion-title">Nice work.</h2>
      <p className="completion-text">Session saved.</p>
      <div className="completion-actions">
        <button className="btn btn-primary" onClick={onDone}>
          Done
        </button>
        <button className="btn btn-secondary" onClick={onViewInsights}>
          See insights
        </button>
      </div>
    </div>
  );
}

export function Session({ stressLevel, pattern, totalDurationSec, onComplete, onBack }: SessionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [showConfirmLeave, setShowConfirmLeave] = useState(false);
  
  const phaseSequence = buildPhaseSequence(pattern);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [phaseRemainingSec, setPhaseRemainingSec] = useState(phaseSequence[0]?.seconds || 0);
  const [elapsedSec, setElapsedSec] = useState(0);
  
  const sessionIdRef = useRef(`session_${Date.now()}`);
  const startTimeRef = useRef<number>(Date.now());
  const intervalRef = useRef<number | null>(null);
  const elapsedSecRef = useRef<number>(0);

  // Sync ref with state
  useEffect(() => {
    elapsedSecRef.current = elapsedSec;
  }, [elapsedSec]);

  const currentPhase: Phase | null = phaseSequence[currentPhaseIndex] || null;

  useEffect(() => {
    if (isPaused || isCompleted || showCompletion) return;

    const tick = () => {
      setElapsedSec((prev) => {
        const newElapsed = elapsedSecRef.current + 0.25;
        elapsedSecRef.current = newElapsed;
        
        if (newElapsed >= totalDurationSec) {
          // Session complete
          setIsCompleted(true);
          setPhaseRemainingSec(0);
          
          const actualDuration = totalDurationSec;
          saveSession({
            id: sessionIdRef.current,
            stressLevel: stressLevel as 1 | 2 | 3 | 4 | 5,
            patternKey: pattern.key,
            techniqueType: pattern.techniqueType,
            plannedDurationSec: totalDurationSec,
            actualDurationSec: actualDuration,
            startedAt: new Date(startTimeRef.current).toISOString(),
            completedAt: new Date().toISOString(),
            completed: true,
          });
          
          setShowCompletion(true);
          return totalDurationSec;
        }

        // Calculate which phase we should be in based on elapsed time
        const cycleTime = phaseSequence.reduce((sum, p) => sum + p.seconds, 0);
        const timeInCycle = newElapsed % cycleTime;
        
        let accumulated = 0;
        let targetPhaseIndex = 0;
        let targetPhaseRemaining = 0;
        
        for (let i = 0; i < phaseSequence.length; i++) {
          const phaseEnd = accumulated + phaseSequence[i].seconds;
          if (timeInCycle < phaseEnd) {
            targetPhaseIndex = i;
            targetPhaseRemaining = phaseEnd - timeInCycle;
            break;
          }
          accumulated = phaseEnd;
        }
        
        setCurrentPhaseIndex(targetPhaseIndex);
        setPhaseRemainingSec(targetPhaseRemaining);

        return newElapsed;
      });
    };

    intervalRef.current = window.setInterval(tick, 250);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, isCompleted, showCompletion, phaseSequence, totalDurationSec, stressLevel, pattern]);

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleEnd = () => {
    if (elapsedSec > 0) {
      saveSession({
        id: sessionIdRef.current,
        stressLevel: stressLevel as 1 | 2 | 3 | 4 | 5,
        patternKey: pattern.key,
        techniqueType: pattern.techniqueType,
        plannedDurationSec: totalDurationSec,
        actualDurationSec: Math.floor(elapsedSec),
        startedAt: new Date(startTimeRef.current).toISOString(),
        completedAt: new Date().toISOString(),
        completed: false,
      });
    }
    onComplete(false);
  };

  const handleBack = () => {
    if (elapsedSec > 0 && !isCompleted) {
      setShowConfirmLeave(true);
    } else {
      onBack();
    }
  };

  const handleConfirmLeave = () => {
    handleEnd();
    setShowConfirmLeave(false);
  };

  const handleSkipHold = () => {
    if (currentPhase && (currentPhase.type === "hold1" || currentPhase.type === "hold2") && currentPhase.seconds > 0) {
      setPhaseRemainingSec(0);
    }
  };

  const progressPercent = (elapsedSec / totalDurationSec) * 100;
  const remainingSec = Math.max(0, totalDurationSec - elapsedSec);

  if (showCompletion) {
    return (
      <>
        <div className="header">
          <button className="btn btn-icon header-back" onClick={handleBack}>
            ←
          </button>
          <div className="header-title">Breathing</div>
        </div>
        <CompletionPanel
          onDone={() => onComplete(true, false)}
          onViewInsights={() => onComplete(true, true)}
        />
      </>
    );
  }

  return (
    <>
      <div className="header">
        <button className="btn btn-icon header-back" onClick={handleBack}>
          ←
        </button>
        <div className="header-title">Deep calm</div>
        <button className="btn btn-icon" style={{ visibility: "hidden" }}>
          i
        </button>
      </div>

      <div className="session-content">
        <BreathingOrb phase={currentPhase} remainingSec={phaseRemainingSec} techniqueType={pattern.techniqueType} />
        
        <div className="breathing-instructions">
          {phaseSequence.map((phase, idx) => {
            const isActive = idx === currentPhaseIndex;
            return (
              <div key={idx} className="breathing-instruction">
                <div className="breathing-instruction-icon" style={{ 
                  opacity: isActive ? 1 : 0.4,
                  background: isActive ? "var(--accent)" : "var(--accent-light)",
                  color: isActive ? "#FFFFFF" : "var(--accent)"
                }}>
                  {phase.type === "inhale" || phase.type === "exhale" ? (
                    <NoseIcon size={24} />
                  ) : (
                    <MouthIcon size={24} />
                  )}
                </div>
                <div className="breathing-instruction-text" style={{ color: isActive ? "var(--accent)" : "var(--muted)" }}>
                  {phase.label} {phase.seconds} sec
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="phase-label">{currentPhase?.label || "Ready"}</div>
        <div className="phase-countdown">{Math.ceil(phaseRemainingSec)}</div>

        <div className="session-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="progress-time">
            <span className="time-elapsed">
              {Math.floor(elapsedSec / 60)}:{String(Math.floor(elapsedSec % 60)).padStart(2, "0")}
            </span>
            <span className="time-total">
              {Math.floor(totalDurationSec / 60)}:{String(totalDurationSec % 60).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="session-controls">
          <button className="control-btn prev-btn" onClick={handleBack} title="Previous">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6L6 18M18 12L6 18L6 6L18 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="control-btn skip-btn" onClick={() => {
            const newElapsed = Math.max(0, elapsedSecRef.current - 30);
            elapsedSecRef.current = newElapsed;
            setElapsedSec(newElapsed);
          }} title="Rewind 30s">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V16M8 12L12 8L16 12M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="skip-time">30</span>
          </button>
          <button className="control-btn play-btn" onClick={handlePause} title={isPaused ? "Resume" : "Pause"}>
            {isPaused ? (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
              </svg>
            ) : (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
                <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
              </svg>
            )}
          </button>
          <button className="control-btn skip-btn" onClick={() => {
            const newElapsed = Math.min(totalDurationSec, elapsedSecRef.current + 30);
            elapsedSecRef.current = newElapsed;
            setElapsedSec(newElapsed);
          }} title="Forward 30s">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V16M16 12L12 16L8 12M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="skip-time">30</span>
          </button>
          <button className="control-btn next-btn" onClick={handleEnd} title="Next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 18L18 6M6 12L18 6L18 18L6 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {showConfirmLeave && (
        <div className="modal-overlay" onClick={() => setShowConfirmLeave(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">Leave session?</div>
            <div className="modal-text">Your progress will be saved, but the session will end.</div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowConfirmLeave(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleConfirmLeave}>
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

