type LoaderProps = {
  size?: "sm" | "md" | "lg";
  text?: string;
};

export default function Loader({
  size = "lg",
  text = "Loading...",
}: LoaderProps) {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-18 w-18 border-4",
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div
          className={`${sizes[size]} animate-spin rounded-full border-[#d1e3d7] border-t-[#145a3a]`}
        />
        <p className="text-sm text-gray-500">{text}</p>
      </div>
    </div>
  );
}
