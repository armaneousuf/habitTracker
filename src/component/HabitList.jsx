import HabitItem from "./HabitItem";

export default function HabitList() {
  const habits = [
    { id: 1, name: "Drink water", completed: false, streak: 3 },
    { id: 2, name: "Read 10 pages", completed: true, streak: 7 },
    { id: 3, name: "Exercise", completed: false, streak: 0 },
    { id: 4, name: "Practice JavaScript", completed: true, streak: 12 },
    { id: 5, name: "Sleep before 11 PM", completed: false, streak: 2 },
  ];
  if (habits.length === 0) {
    return (
      <p className="py-12 text-zinc-500 text-xl text-center">
        No habits yet. Add one above to get started.
      </p>
    );
  }

  return (
    <div className="py-12">
      {habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} />
      ))}
    </div>
  );
}
