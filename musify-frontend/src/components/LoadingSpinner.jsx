const LoadingSpinner = ({ size = "md", text = "" }) => {
  const sizeClass =
    size === "sm"
      ? "w-4 h-4 border-2"
      : size === "lg"
      ? "w-10 h-10 border-4"
      : "w-6 h-6 border-2";

  return (
    <div className="flex items-center justify-center gap-3">
      <div
        className={`${sizeClass} rounded-full border-white/20 border-t-white animate-spin`}
      />
      {text ? <span className="text-sm text-gray-300">{text}</span> : null}
    </div>
  );
};

export default LoadingSpinner;