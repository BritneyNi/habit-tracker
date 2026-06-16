import HabitCard from "./HabitCard.jsx";

export default function HabitList({ habits, onToggleToday, onDelete }) {
  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onToggleToday={() => onToggleToday(habit.id)}
          onDelete={() => onDelete(habit.id)}
        />
      ))}
    </div>
  );
}
