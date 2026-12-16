export default function Header() {
  return (
    <nav className="flex justify-between items-center gap-4">
      <div>
        <h1 className="text-4xl">Habit Tracker</h1>
        <p className="text-zinc-400 text-xl">
          <span>1 / 1 done today</span>
        </p>
      </div>
      <div>
        <p className="text-zinc-400 text-xl">Dec 10 - Dec 16</p>
        <button>prev</button>
        <button>next</button>
      </div>
    </nav>
  );
}
