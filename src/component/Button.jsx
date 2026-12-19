export default function Button({ children, onClick, className }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className={`bg-zinc-800 p-2 rounded text-xl cursor-pointer hover:bg-zinc-700 ${className}`}
      >
        {children}
      </button>
    </div>
  );
}
