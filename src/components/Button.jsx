export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const baseStyles =
    "px-6 py-3 rounded-xl font-medium transition-all duration-200 \
     focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed \
     cursor-pointer active:scale-95"

  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-500 to-purple-600 text-white \
       hover:brightness-110 hover:shadow-lg",
    outline:
      "border border-white/20 text-gray-300 \
       hover:bg-white/10 hover:text-white",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
