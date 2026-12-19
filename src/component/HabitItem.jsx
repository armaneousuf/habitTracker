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

export default function HabitItem({ habit, deleteHabit, toggleDate }) {
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(new Date(), { weekStartsOn: 6 }),
    end: endOfWeek(new Date(), { weekStartsOn: 6 }),
  });
  const streak = getStreak(habit.completedDates);

  return (
    <div className="flex flex-col p-4 bg-zinc-800 gap-2 mt-2 rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <h2 className="text-xl">{habit.name}</h2>
          <span>🍁 {streak}</span>
        </div>
        <Button
          onClick={() => deleteHabit(habit.id)}
          className="border-none p-0 text-red-400 text-[18px]"
        >
          Delete
        </Button>
      </div>
      <div className="flex justify-between gap-2">
        {visibleDates.map((date) => {
          const dateStr = format(date, "yyyy-MM-dd");
          const isDone = habit.completedDates.includes(dateStr);

          return (
            <Button
              key={dateStr}
              disabled={isFuture(date)}
              onClick={() => toggleDate(habit.id, dateStr)}
              className={isDone ? "bg-green-600 hover:bg-green-500" : ""}
            >
              <div className="flex flex-col items-center">
                <span>{format(date, "EEE")}</span>
                <span>{format(date, "d")}</span>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
