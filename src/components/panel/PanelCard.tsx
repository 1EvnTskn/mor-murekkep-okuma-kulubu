export function PanelCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-lila/40 bg-white p-5 shadow-sm md:p-6 ${className}`}
    >
      {children}
    </div>
  );
}
