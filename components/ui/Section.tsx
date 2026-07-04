import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  padding?: boolean;
};

export function Section({ children, className, padding = true }: Props) {
  return (
    <section className={cn(padding && "px-4 py-16 md:px-8 md:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(centered && "text-center", "mb-10 md:mb-14", className)}>
      <h2 className="text-3xl font-semibold text-primary md:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-muted mx-auto text-base md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
