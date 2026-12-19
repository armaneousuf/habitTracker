import Button from "./Button";

export default function Header() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
      <div>
        <h1 className="text-3xl sm:text-4xl">Habit Tracker</h1>
        <p className="text-zinc-400 text-base sm:text-xl">
          <span>1 / 1 done today</span>
        </p>
      </div>
      <div className="w-full sm:w-auto">
        <p className="text-zinc-400 text-base sm:text-xl sm:text-right">
          Dec 10 - Dec 16
        </p>
        <div className="flex gap-2 mt-2 sm:justify-end">
          <Button className="flex-1 sm:flex-none">Prev</Button>
          <Button className="flex-1 sm:flex-none">Next</Button>
        </div>
      </div>
    </header>
  );
}
