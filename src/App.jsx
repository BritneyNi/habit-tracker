import { useLocalStorage } from "./hooks/useLocalStorage.js";
import HabitForm from "./components/HabitForm.jsx";
import HabitList from "./components/HabitList.jsx";
import { todayKey } from "./utils/dateUtils.js";

const COLORS = ["#4f46e5", "#16a34a", "#0ea5e9", "#f59e0b", "#dc2626", "#7c3aed"];

export default function App() {
  const [habits, setHabits] = useLocalStorage("habittrack:habits", []);

  const addHabit = (name) => {
    const newHabit = {
      id: Date.now(),
      name,
      color: COLORS[habits.length % COLORS.length],
      completedDates: [],
    };
    setHabits([...habits, newHabit]);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const toggleToday = (id) => {
    const today = todayKey();
    setHabits(
      habits.map((h) => {
        if (h.id !== id) return h;
        const has = h.completedDates.includes(today);
        return {
          ...h,
          completedDates: has
            ? h.completedDates.filter((d) => d !== today)
            : [...h.completedDates, today],
        };
      })
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>HabitTrack</h1>
        <p className="subtitle">Construye habitos, un dia a la vez</p>
      </header>

      <HabitForm onAdd={addHabit} />

      {habits.length === 0 ? (
        <p className="empty-state">Agrega tu primer habito para empezar a registrar tu progreso.</p>
      ) : (
        <HabitList habits={habits} onToggleToday={toggleToday} onDelete={deleteHabit} />
      )}
    </div>
  );
}
