import { useState } from "react";
import HabitForm from "./component/HabitForm";
import HabitList from "./component/HabitList";
import Header from "./component/Header";

export default function App() {
  const [habits, setHabits] = useState([]);

  function addHabit(name) {
    setHabits((curr) => [
      ...curr,
      { id: crypto.randomUUID(), name, streak: 0, completedDates: [] },
    ]);
  }

  function deleteHabit(id) {
    setHabits((curr) => curr.filter((h) => h.id !== id));
  }

  function toggleDate(habitId, dateStr) {
    setHabits((curr) =>
      curr.map((h) => {
        if (h.id !== habitId) return h;

        const isDone = h.completedDates.includes(dateStr);
        return {
          ...h,
          completedDates: isDone
            ? h.completedDates.filter((d) => d !== dateStr)
            : [...h.completedDates, dateStr],
        };
      }),
    );
  }

  return (
    <main className="max-w-7xl mx-auto p-4 sm:p-6 md:p-10">
      <Header />
      <HabitForm addHabit={addHabit} />
      <HabitList
        habits={habits}
        deleteHabit={deleteHabit}
        toggleDate={toggleDate}
      />
    </main>
  );
}
