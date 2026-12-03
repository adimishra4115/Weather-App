import React from "react";

// Memoizing a row keeps unchanged five-day entries from rerendering.
function DailyRow({ day, emoji, label, rain, left, width, temperatures }) {
  return (
    <div className="daily-row">
      <strong>{day}</strong>
      <span className="daily-condition">
        <span aria-hidden="true">{emoji}</span>
        <span className="daily-condition-label">{label}</span>
      </span>
      <span className="daily-rain">{rain > 0 ? `💧 ${rain}%` : ""}</span>
      <div className="temperature-bar-track">
        <div className="temperature-bar" style={{ left: `${left}%`, width: `${Math.max(width, 8)}%` }} />
      </div>
      <span className="daily-temperatures">{temperatures}</span>
    </div>
  );
}

export default React.memo(DailyRow);
