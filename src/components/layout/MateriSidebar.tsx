"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  X,
  Info,
  Code,
  Layout,
  Type,
  Link as LinkIcon,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { MATERI_INDEX, type MateriTrack } from "@/data/materiIndex";
import { cn } from "@/lib/utils";
import { useCourseProgress } from "@/hooks/useCourseProgress";

interface MateriSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MateriSidebar({ isOpen, onClose }: MateriSidebarProps) {
  const pathname = usePathname();
  const trackId = pathname.split("/")[2] || "html";

  const currentTrack =
    MATERI_INDEX.find((t) => t.id === trackId) || MATERI_INDEX[0];

  // Dynamic progress integration
  const { completedSlugs, isLoaded } = useCourseProgress(currentTrack.id);

  // Calculate Progress
  const totalItems = currentTrack.items.length;
  const completedCount = completedSlugs.length;
  const progressPercent =
    totalItems > 0 && isLoaded
      ? Math.round((completedCount / totalItems) * 100)
      : 0;

  // Helper to pick a random-ish relevant icon based on index
  const getIconForIndex = (
    index: number,
    isActive: boolean,
    isCompleted: boolean,
  ) => {
    if (isCompleted && !isActive)
      return <CheckCircle2 size={16} className="text-green-500" />;

    const icons = [Info, Code, Layout, Type, LinkIcon];
    const IconComponent = icons[index % icons.length];
    return (
      <IconComponent
        size={16}
        className={
          isActive ? "text-[#f96302]" : "text-slate-500 dark:text-slate-400"
        }
      />
    );
  };

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#fcfcfc] dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800">
      {/* HEADER PROGRESS */}
      <div className="p-6 pb-2 pt-8 flex items-center justify-between">
        <div className="w-full">
          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-4 uppercase">
            Course Progress
          </h4>
          <div className="flex justify-between items-end mb-2">
            <span className="font-bold text-slate-800 dark:text-slate-200 text-lg">
              {currentTrack.title} Dasar
            </span>
            <span className="text-[#f96302] font-bold text-sm tracking-wide">
              {progressPercent}%
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden flex">
            <div
              className="bg-[#f96302] h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="md:hidden p-1 text-gray-500 absolute top-4 right-4">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col mt-4">
        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-4 uppercase px-2">
          {currentTrack.id} FUNDAMENTALS
        </h4>

        <div className="flex flex-col gap-1">
          {currentTrack.items.map((item, index) => {
            const href = `/materi/${currentTrack.id}/${item.slug}`;
            const isActive = pathname === href;
            const isCompleted = completedSlugs.includes(item.slug);
            const isLocked = false; // All items are unlocked

            return (
              <Link
                key={item.id}
                href={isLocked ? "#" : href}
                onClick={() => {
                  if (window.innerWidth < 768 && !isLocked) onClose();
                }}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-[20px] transition-all duration-200 font-medium text-sm group",
                  isActive
                    ? "bg-[#ffecd6] dark:bg-orange-500/20 text-[#f96302] dark:text-orange-400"
                    : isLocked
                      ? "text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-60"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
                )}>
                <div className="flex items-center gap-3">
                  {isLocked ? (
                    <Lock size={16} className="text-slate-400" />
                  ) : (
                    getIconForIndex(index, isActive, isCompleted)
                  )}
                  <span className="truncate max-w-[150px]">
                    {item.title.replace(/Bab \d+:\s/, "")}
                  </span>
                </div>
                {!isLocked && (
                  <ChevronRight
                    size={14}
                    className={
                      isActive
                        ? "text-[#f96302] dark:text-orange-400"
                        : "text-slate-400 dark:text-slate-600 opacity-0 group-hover:opacity-100"
                    }
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed top-[72px] md:top-20 bottom-0 left-0 z-50 w-[280px] md:w-72 transform transition-transform duration-300 ease-in-out md:translate-x-0 border-r border-slate-100 dark:border-slate-800",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}>
        {SidebarContent}
      </aside>
    </>
  );
}
