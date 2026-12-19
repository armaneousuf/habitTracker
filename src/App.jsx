import { useState } from "react";
import HabitForm from "./component/HabitForm";
import HabitList from "./component/HabitList";
import Header from "./component/Header";

export default function App() {
  const [habits, setHabits] = useState([]);

  function addHabit(name) {
    setHabits((curr) => [...curr, { id: crypto.randomUUID(), name, streak: 0, completedDates: [] }]);
  }

  function deleteHabit(id) {
    setHabits(curr => curr.filter(h => h.id !== id))
  }

  return (
    <main className="max-w-7xl mx-auto p-10">
      <Header />
      <HabitForm addHabit={addHabit} />
      <HabitList habits={habits} deleteHabit={deleteHabit}/>
    </main>
  );
}
