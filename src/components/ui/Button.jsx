export default function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}) {
  const styles = {
    primary:
      "bg-blue-900 text-white hover:bg-blue-800",

    secondary:
      "border border-blue-900 bg-white text-blue-900 hover:bg-blue-50",
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        rounded-xl
        px-6
        py-3
        font-semibold
        transition-all
        duration-300
        shadow-md
        hover:scale-105
        active:scale-95
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${styles[variant]}
      `}
    >
      {children}
    </button>
  );
}