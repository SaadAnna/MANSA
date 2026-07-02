type ButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Button({
  children,
  className = "",
}: ButtonProps) {
  return (
    <button
      className={`rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-violet-500 hover:scale-105 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}