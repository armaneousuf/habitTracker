import Button from "./Button";
import {
  eachDayOfInterval,
  endOfWeek,
  startOfWeek,
  format,
  isFuture,
  subDays,
} from "date-fns";

function getStreak(completedDates) {
  let day = new Date();
  if (!completedDates.includes(format(day, "yyyy-MM-dd"))) {
    day = subDays(day, 1);
  }

  let streak = 0;
  while (completedDates.includes(format(day, "yyyy-MM-dd"))) {
    streak++;
    day = subDays(day, 1);
  }
  return streak;
}

export default function HabitItem({
  habit,
  weekStart,
  deleteHabit,
  toggleDate,
}) {
  const day = weekStart ?? new Date();
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(day, { weekStartsOn: 6 }),
    end: endOfWeek(day, { weekStartsOn: 6 }),
  });
  const streak = getStreak(habit.completedDates);

  return (
    <div className="flex flex-col p-3 sm:p-4 bg-zinc-800 gap-3 sm:gap-2 mt-2 rounded-xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2 items-center min-w-0">
          <h2 className="text-lg sm:text-xl wrap-break-word min-w-0">
            {habit.name}
          </h2>
          <span className="shrink-0">🍁 {streak}</span>
        </div>
        <Button
          onClick={() => deleteHabit(habit.id)}
          className="border-none p-0 text-red-400 text-base sm:text-[18px] shrink-0"
        >
          Delete
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {visibleDates.map((date) => {
          const dateStr = format(date, "yyyy-MM-dd");
          const isDone = habit.completedDates.includes(dateStr);

          return (
            <Button
              key={dateStr}
              disabled={isFuture(date)}
              onClick={() => toggleDate(habit.id, dateStr)}
              className={`w-full min-w-0 p-1.5 sm:p-2 text-sm sm:text-base md:text-xl ${
                isDone ? "bg-green-600 hover:bg-green-500" : ""
              }`}
            >
              <div className="flex flex-col items-center leading-tight">
                <span className="text-xs sm:text-sm md:text-base">
                  {format(date, "EEE")}
                </span>
                <span>{format(date, "d")}</span>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
