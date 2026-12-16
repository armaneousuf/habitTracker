export default function Button({ children, onClick }) {
  return (
    <div>
      <button type="button" onClick={onClick} className="bg-zinc-800 p-2 rounded text-xl cursor-pointer hover:bg-zinc-700">
        {children}
      </button>
    </div>
  );
}
