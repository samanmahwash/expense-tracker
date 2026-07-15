const Spinner = ({ size = "md", fullScreen = false }) => {
  const sizeMap = { sm: "h-5 w-5 border-2", md: "h-9 w-9 border-[3px]", lg: "h-14 w-14 border-4" };

  const spinner = (
    <div
      className={`${sizeMap[size]} rounded-full border-primary/25 border-t-primary animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return <div className="flex items-center justify-center min-h-[60vh]">{spinner}</div>;
  }
  return spinner;
};

export default Spinner;
