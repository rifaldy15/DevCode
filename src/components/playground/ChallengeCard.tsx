import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { ChallengeData } from "@/data/challengesIndex";

interface ChallengeCardProps {
  challenge: ChallengeData;
}

export function ChallengeCard({ challenge }: ChallengeCardProps) {
  // Determine badge colors based on difficulty
  const difficultyColors = {
    Mudah: "bg-green-100 text-green-700 border-green-200",
    Menengah: "bg-yellow-100 text-yellow-700 border-yellow-200",
    Sulit: "bg-red-100 text-red-700 border-red-200",
  };

  const categoryColors = {
    "HTML & CSS": "bg-blue-100 text-blue-700",
    JavaScript: "bg-yellow-100 text-yellow-800",
    React: "bg-cyan-100 text-cyan-700",
    SQL: "bg-emerald-100 text-emerald-700",
  };

  const diffColor =
    difficultyColors[challenge.difficulty] || "bg-gray-100 text-gray-700";
  const catColor =
    categoryColors[challenge.category] || "bg-gray-100 text-gray-700";

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm p-6 hover:shadow-md hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full ${catColor}`}>
          {challenge.category}
        </span>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${diffColor}`}>
          {challenge.difficulty}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
        {challenge.title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 grow">
        {challenge.description}
      </p>

      <div className="mt-auto">
        <Link
          href={`/playground/${challenge.slug}`}
          className="flex items-center justify-center w-full py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white font-semibold border border-gray-200 dark:border-slate-700 group-hover:bg-orange-500 dark:group-hover:bg-orange-500 group-hover:text-white dark:group-hover:text-white group-hover:border-orange-500 transition-all duration-300">
          <Play size={16} className="mr-2" />
          Mulai Tantangan
        </Link>
      </div>
    </div>
  );
}
