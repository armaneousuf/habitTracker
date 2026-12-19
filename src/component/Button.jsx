export default function Button({ children, onClick, className, ...props }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        {...props}
        className={`bg-zinc-800 p-2 rounded text-xl cursor-pointer hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-zinc-800 ${className}`}
      >
        {children}
      </button>
    </div>
  );
}
