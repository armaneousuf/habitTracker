import { twMerge } from "tailwind-merge";
export default function Button({ children, className, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={twMerge(
        "bg-zinc-800 p-2 rounded text-base sm:text-xl cursor-pointer hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-zinc-800",
        className,
      )}
    >
      {children}
    </button>
  );
}
