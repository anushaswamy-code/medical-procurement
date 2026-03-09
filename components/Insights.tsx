import React, { useMemo } from "react";
import { SessionRecord } from "../types";
import { getSessions } from "../lib/storage";
import { SessionHistoryList } from "./SessionHistoryList";

interface InsightsProps {
  onNavigate: (route: "home" | "settings") => void;
}

function calculateStreak(sessions: SessionRecord[]): number {
  if (sessions.length === 0) return 0;

  const completedSessions = sessions.filter((s) => s.completed);
  if (completedSessions.length === 0) return 0;

  // Get unique dates with at least one completed session
  const dates = new Set<string>();
  completedSessions.forEach((session) => {
    const date = new Date(session.completedAt || session.startedAt).toDateString();
    dates.add(date);
  });

  const sortedDates = Array.from(dates)
    .map((d) => new Date(d).getTime())
    .sort((a, b) => b - a);

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTime = today.getTime();

  for (let i = 0; i < sortedDates.length; i++) {
    const date = new Date(sortedDates[i]);
    date.setHours(0, 0, 0, 0);
    const expectedTime = todayTime - streak * 86400000;
    
    if (date.getTime() === expectedTime) {
      streak++;
    } else if (i === 0 && date.getTime() === todayTime) {
      // Today has a session
      streak = 1;
    } else {
      break;
    }
  }

  return streak;
}

function getThisWeekCount(sessions: SessionRecord[]): number {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  return sessions.filter((session) => {
    const sessionDate = new Date(session.completedAt || session.startedAt);
    return session.completed && sessionDate >= weekAgo;
  }).length;
}

export function Insights({ onNavigate }: InsightsProps) {
  const sessions = getSessions();
  const completedSessions = sessions.filter((s) => s.completed);
  const recentSessions = completedSessions
    .sort((a, b) => {
      const timeA = new Date(a.completedAt || a.startedAt).getTime();
      const timeB = new Date(b.completedAt || b.startedAt).getTime();
      return timeB - timeA;
    })
    .slice(0, 10);

  const streak = useMemo(() => calculateStreak(sessions), [sessions]);
  const thisWeek = useMemo(() => getThisWeekCount(sessions), [sessions]);

  return (
    <>
      <div className="header">
        <button className="btn btn-icon header-back" onClick={() => onNavigate("home")}>
          ←
        </button>
        <div className="header-title">Insights</div>
      </div>

      <div className="insights-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{streak}</div>
            <div className="stat-label">Streak</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{thisWeek}</div>
            <div className="stat-label">This week</div>
          </div>
        </div>

        <h3>Sessions</h3>
        {recentSessions.length > 0 ? (
          <SessionHistoryList sessions={recentSessions} />
        ) : (
          <div className="empty-state">
            <div className="empty-state-title">No sessions yet</div>
            <div className="empty-state-text">Start your first breathing session to see insights here.</div>
            <button className="btn btn-primary mt-2" onClick={() => onNavigate("home")}>
              Start breathing
            </button>
          </div>
        )}
      </div>
    </>
  );
}

