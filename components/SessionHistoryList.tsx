import React from "react";
import { SessionRecord } from "../types";
import { getPatternByKey } from "../lib/breathingEngine";

interface SessionHistoryListProps {
  sessions: SessionRecord[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function SessionHistoryList({ sessions }: SessionHistoryListProps) {
  if (sessions.length === 0) {
    return null;
  }

  return (
    <div className="sessions-list">
      {sessions.map((session) => {
        const pattern = getPatternByKey(session.patternKey);
        return (
          <div key={session.id} className="session-item">
            <div className="session-item-info">
              <div className="session-item-pattern">{pattern.name}</div>
              <div className="session-item-meta">
                Stress {session.stressLevel} • {formatDuration(session.actualDurationSec)} • {formatDate(session.completedAt || session.startedAt)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

