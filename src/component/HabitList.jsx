import HabitItem from "./HabitItem";

export default function HabitList({
  habits,
  weekStart,
  deleteHabit,
  toggleDate,
}) {
  if (habits.length === 0) {
    return (
      <p className="py-8 sm:py-12 text-zinc-500 text-base sm:text-xl text-center">
        No habits yet. Add one above to get started.
      </p>
    );
  }

  return (
    <div className="py-6 sm:py-10 md:py-12">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          weekStart={weekStart}
          deleteHabit={deleteHabit}
          toggleDate={toggleDate}
        />
      ))}
    </div>
  );
}
