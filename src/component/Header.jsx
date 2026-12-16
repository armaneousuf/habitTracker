import Button from "./Button";

export default function Header() {
  return (
    <header className="flex justify-between items-center gap-4">
      <div>
        <h1 className="text-4xl">Habit Tracker</h1>
        <p className="text-zinc-400 text-xl">
          <span>1 / 1 done today</span>
        </p>
      </div>
      <div>
        <p className="text-zinc-400 text-xl">Dec 10 - Dec 16</p>
        <div className="flex justify-between items-center mt-2">
          <Button>Prev</Button>
          <Button>Next</Button>
        </div>
      </div>
    </header>
  );
}
