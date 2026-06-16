import { getLastNDays } from "../utils/dateUtils.js";

const WEEKS = 12;
const DAYS = WEEKS * 7;

export default function Heatmap({ completedDates, color }) {
  const days = getLastNDays(DAYS);
  const completedSet = new Set(completedDates);

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="heatmap">
      {weeks.map((week, weekIndex) => (
        <div className="heatmap-week" key={weekIndex}>
          {week.map((day) => (
            <div
              key={day}
              className="heatmap-day"
              title={day}
              style={{
                backgroundColor: completedSet.has(day) ? color : "#e2e8f0",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
