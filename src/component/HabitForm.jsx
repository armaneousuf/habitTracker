import { useState } from "react";
import Button from "./Button";

export default function HabitForm({ addHabit }) {
  const [name, setName] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    setName("");
    addHabit(name.trim());
  }

  return (
    <form
      className="flex flex-col sm:flex-row gap-3 mt-5"
      onSubmit={handleSubmit}
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        className="flex-1 min-w-0 outline-none bg-zinc-800 px-4 py-2 rounded-lg text-base sm:text-xl"
        placeholder="Add habit"
      />
      <Button
        type="submit"
        disabled={!name.trim()}
        className="w-full sm:w-auto shrink-0"
      >
        Add Habit
      </Button>
    </form>
  );
}
