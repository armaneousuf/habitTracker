import { twMerge } from "tailwind-merge";
export default function Button({ children, onClick, className, ...props }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        {...props}
        className={twMerge(
          "bg-zinc-800 p-2 rounded text-xl cursor-pointer hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-800",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
