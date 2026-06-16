import Heatmap from "./Heatmap.jsx";
import { calculateStreaks, todayKey } from "../utils/dateUtils.js";

export default function HabitCard({ habit, onToggleToday, onDelete }) {
  const { current, longest } = calculateStreaks(habit.completedDates);
  const doneToday = habit.completedDates.includes(todayKey());

  return (
    <div className="habit-card" style={{ borderLeftColor: habit.color }}>
      <div className="habit-card-header">
        <h3>{habit.name}</h3>
        <button className="icon-btn danger" onClick={onDelete}>
          Eliminar
        </button>
      </div>

      <div className="habit-stats">
        <span>
          Racha actual: <strong>{current}</strong> dias
        </span>
        <span>
          Mejor racha: <strong>{longest}</strong> dias
        </span>
      </div>

      <Heatmap completedDates={habit.completedDates} color={habit.color} />

      <button className={`btn ${doneToday ? "btn-done" : "btn-primary"}`} onClick={onToggleToday}>
        {doneToday ? "Hecho hoy" : "Marcar como hecho hoy"}
      </button>
    </div>
  );
}
