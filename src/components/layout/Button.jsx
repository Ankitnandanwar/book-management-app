const Button = ({
  title,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        rounded-sm
        bg-blue-600
        text-sm font-medium text-white
        shadow-sm
        transition-all duration-200
        hover:bg-blue-700
        hover:shadow-md
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-50
        w-auto
        ${className}
      `}
    >
      {title}
    </button>
  );
};

export default Button;