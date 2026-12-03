import React from "react";

// Memoizing each card avoids rerendering unchanged cards when unit or theme changes.
function HourlyCard({ time, emoji, temperature, rain }) {
  return (
    <div className="hour-card">
      <span className="hour-time">{time}</span>
      <span className="hour-emoji" aria-hidden="true">{emoji}</span>
      <strong>{temperature}</strong>
      {rain > 0 && <span className="rain-chance">💧 {rain}%</span>}
    </div>
  );
}

export default React.memo(HourlyCard);
