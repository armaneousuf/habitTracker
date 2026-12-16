import Button from "./Button";

export default function HabitForm() {
    return (
        <form className="flex gap-3 mt-5">
            <input type="text" className="flex-1 outline-none bg-zinc-800 px-4 py-2 rounded-lg" placeholder="Add habit"/>
            <Button>Add Habit</Button>
        </form>
    )
}