import Button from "./Button";
import { eachDayOfInterval, endOfWeek, startOfWeek, format } from "date-fns";

export default function HabitItem({ habit }) {
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(new Date(), { weekStartsOn: 6 }),
    end: endOfWeek(new Date(), { weekStartsOn: 6 }),
  });
  return (
    <div className="flex flex-col p-4 bg-zinc-800 gap-2 mt-2 rounded-xl">
      <div className="flex justify-between items-center">
        <h2 className="text-xl">{habit.name}</h2>
        <span>🍁 {habit.streak}</span>
      </div>
      <div className="flex justify-between gap-2">
        {visibleDates.map((date) => (
          <Button key={date.toISOString()}>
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
