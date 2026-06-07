interface InkBlobProps {
  className?: string;
  variant?: "subtle" | "medium" | "bold";
}

export function InkBlob({ className = "", variant = "subtle" }: InkBlobProps) {
  const opacity =
    variant === "bold" ? "opacity-20" : variant === "medium" ? "opacity-15" : "opacity-10";

  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-mor ${opacity} blur-3xl ${className}`}
      style={{
        borderRadius: "42% 58% 55% 45% / 48% 52% 48% 52%",
      }}
      aria-hidden="true"
    />
  );
}
