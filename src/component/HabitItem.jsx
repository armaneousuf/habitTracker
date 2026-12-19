import Button from "./Button";
import {
  eachDayOfInterval,
  endOfWeek,
  startOfWeek,
  format,
  isFuture,
} from "date-fns";

export default function HabitItem({ habit, deleteHabit }) {
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(new Date(), { weekStartsOn: 6 }),
    end: endOfWeek(new Date(), { weekStartsOn: 6 }),
  });
  return (
    <div className="flex flex-col p-4 bg-zinc-800 gap-2 mt-2 rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <h2 className="text-xl">{habit.name}</h2>
          <span>🍁 {habit.streak}</span>
        </div>
        <Button onClick={() => deleteHabit(habit.id)} className="border-none p-0 text-red-400 text-[18px]">
          Delete
        </Button>
      </div>
      <div className="flex justify-between gap-2">
        {visibleDates.map((date) => (
          <Button key={date.toISOString()} disabled={isFuture(date)}>
            <div className="flex flex-col items-center">
              <span>{format(date, "EEE")}</span>
              <span>{format(date, " d")}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
