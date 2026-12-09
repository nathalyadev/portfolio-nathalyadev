import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-xs font-semibold tracking-[0.18em] text-petrol-blue uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionLabelWithLine({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <SectionLabel>{children}</SectionLabel>
      <span className="h-px min-w-8 flex-1 bg-beige" aria-hidden />
    </div>
  );
}