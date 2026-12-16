import HabitForm from "./component/HabitForm";
import HabitList from "./component/HabitList";
import Header from "./component/Header";

export default function App() {
  return (
    <main className="max-w-7xl mx-auto p-10">
      <Header />
      <HabitForm />
      <HabitList />
    </main>
  )
}