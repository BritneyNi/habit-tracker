export function formatDateKey(date) {
  return date.toISOString().slice(0, 10); // YYYY-MM-DD
}

export function todayKey() {
  return formatDateKey(new Date());
}

export function getLastNDays(n) {
  const days = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(formatDateKey(d));
  }
  return days;
}

function daysBetween(dateKeyA, dateKeyB) {
  const a = new Date(dateKeyA);
  const b = new Date(dateKeyB);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

export function calculateStreaks(completedDates) {
  if (completedDates.length === 0) return { current: 0, longest: 0 };

  const sorted = [...new Set(completedDates)].sort();
  let longest = 1;
  let runningStreak = 1;

  for (let i = 1; i < sorted.length; i++) {
    const diff = daysBetween(sorted[i - 1], sorted[i]);
    runningStreak = diff === 1 ? runningStreak + 1 : 1;
    longest = Math.max(longest, runningStreak);
  }

  const lastCompleted = sorted[sorted.length - 1];
  const diffFromToday = daysBetween(lastCompleted, todayKey());

  // Si el ultimo dia completado fue hoy o ayer, la racha actual sigue viva.
  const current = diffFromToday <= 1 ? runningStreak : 0;

  return { current, longest };
}
