import { endOfWeek, format } from "date-fns";
import Button from "./Button";

export default function Header({
  habits,
  weekStart,
  onPrevWeek,
  onNextWeek,
  disableNextWeek,
}) {
  const today = format(new Date(), "yyyy-MM-dd");
  const doneToday = habits.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;
  const weekEnd = endOfWeek(weekStart, { weekStartsOn: 6 });
  const weekRange = `${format(weekStart, "MMM d")} - ${format(weekEnd, "MMM d")}`;

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
      <div>
        <h1 className="text-3xl sm:text-4xl">Habit Tracker</h1>
        <p className="text-zinc-400 text-base sm:text-xl">
          <span>
            {doneToday} / {habits.length} done today
          </span>
        </p>
      </div>
      <div className="w-full sm:w-auto">
        <p className="text-zinc-400 text-base sm:text-xl sm:text-right">
          {weekRange}
        </p>
        <div className="flex gap-2 mt-2 sm:justify-end">
          <Button onClick={onPrevWeek} className="flex-1 sm:flex-none">
            Prev
          </Button>
          <Button
            onClick={onNextWeek}
            disabled={disableNextWeek}
            className="flex-1 sm:flex-none"
          >
            Next
          </Button>
        </div>
      </div>
    </header>
  );
}
