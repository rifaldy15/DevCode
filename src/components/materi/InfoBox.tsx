import React from "react";
import { Info, AlertTriangle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface InfoBoxProps {
  type: "info" | "warning" | "tip";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const config = {
  info: {
    icon: Info,
    styles: "bg-blue-50 text-blue-900 border-blue-200",
    iconColor: "text-blue-500",
  },
  warning: {
    icon: AlertTriangle,
    styles: "bg-orange-50 text-orange-900 border-orange-200",
    iconColor: "text-orange-500",
  },
  tip: {
    icon: Lightbulb,
    styles: "bg-green-50 text-green-900 border-green-200",
    iconColor: "text-green-500",
  },
};

export function InfoBox({ type, title, children, className }: InfoBoxProps) {
  const Icon = config[type].icon;

  // If it's the "Tahukah Kamu?" style, we customize it specifically matching the UI reference
  if (type === "info") {
    return (
      <div
        className={cn(
          "my-10 p-6 rounded-[40px] border border-blue-400/50 bg-[#f4faff] flex gap-4 md:gap-5 shadow-sm transform hover:-translate-y-1 transition-transform overflow-hidden relative",
          className,
        )}>
        {/* Decorative left arc */}
        <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-500 rounded-l-[40px]"></div>
        <div className="shrink-0 flex items-start pt-1 pl-2">
          <div className="bg-blue-500 text-white p-1.5 rounded-full">
            <Icon size={18} strokeWidth={2.5} />
          </div>
        </div>
        <div>
          {title && (
            <h5 className="font-bold mb-1 text-slate-800 text-[15px]">
              {title}
            </h5>
          )}
          <div className="text-[14px] leading-relaxed text-[#1a56db]">
            {children}
          </div>
        </div>
      </div>
    );
  }

  // Fallback for others
  return (
    <div
      className={cn(
        "my-8 p-5 rounded-2xl border flex gap-4",
        config[type].styles,
        className,
      )}>
      <div className="shrink-0 mt-0.5">
        <Icon size={22} className={config[type].iconColor} />
      </div>
      <div>
        {title && (
          <h5 className="font-bold mb-1.5 font-heading text-slate-800">
            {title}
          </h5>
        )}
        <div className="text-sm leading-relaxed opacity-90">{children}</div>
      </div>
    </div>
  );
}
