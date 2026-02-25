interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({
  children,
  className = "",
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={`glass rounded-2xl p-6 ${
        hover ? "transition-colors hover:border-dossier-gold/30" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
