export default function Button({
  children,
  onClick,
  className = "",
  disabled = false,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded text-white transition 
        ${
          disabled
            ? "bg-gray-400 cursor-not-allowed"
            : className + " hover:opacity-90"
        }`}
    >
      {children}
    </button>
  );
}