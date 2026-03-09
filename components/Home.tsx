import React, { useState, useEffect, useMemo } from "react";
import { StressLevel, Pattern, Technique } from "../types";
import { getRecommendedPattern, getScaledDurationSec, getAllPatterns } from "../lib/breathingEngine";
import { getPreferences } from "../lib/storage";
import { getRecommendedTechniques, getPrimaryTechnique, getTechniqueByType } from "../lib/techniques";
import { SegmentedStress } from "./SegmentedStress";
import { PatternCard } from "./PatternCard";
import { TechniqueCard } from "./TechniqueCard";
import { SearchBar } from "./SearchBar";
import { FeaturedSessionCard } from "./FeaturedSessionCard";

interface HomeProps {
  onStartSession: (stressLevel: StressLevel, pattern: Pattern, durationSec: number) => void;
  onNavigate: (route: "insights" | "settings") => void;
}

export function Home({ onStartSession, onNavigate }: HomeProps) {
  const [stressLevel, setStressLevel] = useState<StressLevel>(3);
  const [pattern, setPattern] = useState<Pattern>(getRecommendedPattern(3));
  const [durationSec, setDurationSec] = useState<number>(240);
  const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    const prefs = getPreferences();
    const recommended = getRecommendedPattern(stressLevel);
    const scaled = getScaledDurationSec(recommended.baseDurationSec, prefs.lengthMultiplier);
    setPattern(recommended);
    setDurationSec(scaled);
    setSelectedTechnique(null);
  }, [stressLevel]);

  const recommendedTechniques = getRecommendedTechniques(stressLevel);
  const primaryTechnique = getPrimaryTechnique(stressLevel);
  const prefs = getPreferences();

  // Featured sessions data
  const featuredSessions = useMemo(() => {
    const allPatterns = getAllPatterns();
    return [
      {
        pattern: allPatterns.find(p => p.key === "deep_settle") || allPatterns[0],
        technique: getTechniqueByType("energizing"),
        tags: ["60 min", "Deep", "Calm"],
      },
      {
        pattern: allPatterns.find(p => p.key === "steady_calm") || allPatterns[0],
        technique: getTechniqueByType("focus"),
        tags: ["30 min", "Focus", "Balance"],
      },
      {
        pattern: allPatterns.find(p => p.key === "quick_reset") || allPatterns[0],
        technique: getTechniqueByType("calming"),
        tags: ["2 min", "Quick", "Reset"],
      },
    ];
  }, []);

  // Filtered sessions based on search
  const filteredSessions = useMemo(() => {
    if (!searchQuery.trim()) return featuredSessions;
    
    const query = searchQuery.toLowerCase();
    return featuredSessions.filter(session => 
      session.pattern.name.toLowerCase().includes(query) ||
      session.technique.name.toLowerCase().includes(query) ||
      session.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [searchQuery, featuredSessions]);

  const handleTechniqueSelect = (technique: Technique) => {
    setSelectedTechnique(technique);
    const prefs = getPreferences();
    // Find a pattern that matches this technique type
    const allPatterns = getAllPatterns();
    const matchingPattern = allPatterns.find(p => p.techniqueType === technique.type);
    
    if (matchingPattern) {
      const scaled = getScaledDurationSec(matchingPattern.baseDurationSec, prefs.lengthMultiplier);
      setPattern(matchingPattern);
      setDurationSec(scaled);
    } else {
      // Fallback to recommended pattern
      const recommended = getRecommendedPattern(stressLevel);
      const scaled = getScaledDurationSec(recommended.baseDurationSec, prefs.lengthMultiplier);
      setPattern(recommended);
      setDurationSec(scaled);
    }
  };

  const handleStart = () => {
    onStartSession(stressLevel, pattern, durationSec);
  };

  const handleFeaturedClick = (session: typeof featuredSessions[0]) => {
    const scaled = getScaledDurationSec(session.pattern.baseDurationSec, prefs.lengthMultiplier);
    setPattern(session.pattern);
    setDurationSec(scaled);
    onStartSession(stressLevel, session.pattern, scaled);
  };

  return (
    <div className="home-content">
      <div className="home-header">
        <h1 className="home-title">Deep calm</h1>
        <p className="subtitle">Guided breathing for right now.</p>
      </div>

      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {!searchQuery && (
        <>
          <div className="featured-large-section">
            <div className="featured-large-grid">
              {featuredSessions.slice(0, 2).map((session, idx) => (
                <FeaturedSessionCard
                  key={idx}
                  pattern={session.pattern}
                  technique={session.technique}
                  durationSec={getScaledDurationSec(session.pattern.baseDurationSec, prefs.lengthMultiplier)}
                  tags={session.tags}
                  onClick={() => handleFeaturedClick(session)}
                  isLarge={true}
                />
              ))}
            </div>
          </div>

          <div className="stress-section">
            <div className="stress-label">How stressed are you?</div>
            <SegmentedStress value={stressLevel} onChange={setStressLevel} />
          </div>

          <div className="techniques-section">
            <div className="techniques-label">Recommended techniques</div>
            <div className="techniques-grid">
              {recommendedTechniques.map((technique) => {
                const techPattern = getRecommendedPattern(stressLevel);
                const techDuration = getScaledDurationSec(techPattern.baseDurationSec, prefs.lengthMultiplier);
                const isPrimary = technique.type === primaryTechnique.type;
                
                return (
                  <TechniqueCard
                    key={technique.type}
                    technique={technique}
                    durationSec={techDuration}
                    isRecommended={isPrimary}
                    onClick={() => handleTechniqueSelect(technique)}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}

      {searchQuery && (
        <div className="search-results-section">
          <div className="section-header">
            <h3>Search Results</h3>
            <span className="results-count">{filteredSessions.length} found</span>
          </div>
          <div className="search-results-grid">
            {filteredSessions.map((session, idx) => (
              <FeaturedSessionCard
                key={idx}
                pattern={session.pattern}
                technique={session.technique}
                durationSec={getScaledDurationSec(session.pattern.baseDurationSec, prefs.lengthMultiplier)}
                tags={session.tags}
                onClick={() => handleFeaturedClick(session)}
                isLarge={false}
              />
            ))}
          </div>
          {filteredSessions.length === 0 && (
            <div className="empty-search">
              <p>No sessions found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}

      {!searchQuery && (
        <div className="featured-section">
          <div className="section-header">
            <h3>Featured for you</h3>
            <button className="see-all-link">See all</button>
          </div>
          <div className="featured-list">
            {featuredSessions.map((session, idx) => (
              <FeaturedSessionCard
                key={idx}
                pattern={session.pattern}
                technique={session.technique}
                durationSec={getScaledDurationSec(session.pattern.baseDurationSec, prefs.lengthMultiplier)}
                tags={session.tags}
                onClick={() => handleFeaturedClick(session)}
                isLarge={false}
              />
            ))}
          </div>
        </div>
      )}

      {selectedTechnique && !searchQuery && (
        <PatternCard pattern={pattern} durationSec={durationSec} />
      )}

      <div className="home-actions">
        <button className="btn btn-primary" onClick={handleStart}>
          Start
        </button>
        <button className="btn btn-secondary" onClick={() => onNavigate("insights")}>
          View insights
        </button>
        <button className="btn btn-text" onClick={() => onNavigate("settings")}>
          Settings
        </button>
      </div>
    </div>
  );
}

