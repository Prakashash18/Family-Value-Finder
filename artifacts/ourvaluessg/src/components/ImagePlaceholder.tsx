interface ImagePlaceholderProps {
  label: string;
  height?: number;
  className?: string;
}

export function ImagePlaceholder({ label, height = 160, className = "" }: ImagePlaceholderProps) {
  return (
    <div
      className={`w-full overflow-hidden flex items-center justify-center relative ${className}`}
      style={{ height }}
    >
      {/* Subtle diagonal stripe pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent 0px,
            transparent 7px,
            rgba(55, 45, 30, 0.07) 7px,
            rgba(55, 45, 30, 0.07) 8px
          )`,
          backgroundColor: "hsl(40 36% 88%)",
        }}
      />
      {/* Centered label */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 px-8 text-center">
        <div className="w-4 h-[1px] bg-card-foreground/20 mx-auto" />
        <p className="font-sans text-[10px] uppercase tracking-widest text-card-foreground/30 leading-relaxed">
          {label}
        </p>
        <div className="w-4 h-[1px] bg-card-foreground/20 mx-auto" />
      </div>
    </div>
  );
}
