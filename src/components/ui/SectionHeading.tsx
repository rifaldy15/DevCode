import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

interface SectionHeadingProps {
  badge?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center"
          ? "items-center text-center mx-auto"
          : "items-start text-left",
        className,
      )}>
      {badge && (
        <Badge
          variant="secondary"
          className="px-4 py-1.5 text-sm uppercase tracking-wider">
          {badge}
        </Badge>
      )}

      <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-dark dark:text-white leading-tight tracking-tight max-w-3xl">
        {title}
      </h2>

      {description && (
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
