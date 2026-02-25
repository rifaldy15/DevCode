import React from "react";
import { getChallengeBySlug, CHALLENGES } from "@/data/challengesIndex";
import { CodePlayground } from "@/components/playground/CodePlayground";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lightbulb, Info } from "lucide-react";

interface ChallengePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return CHALLENGES.map((c) => ({ slug: c.slug }));
}

export default async function ChallengePage({ params }: ChallengePageProps) {
  const { slug } = await params;
  const challenge = getChallengeBySlug(slug);

  if (!challenge) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col pt-16 h-screen">
      {/* Top Navigation Bar inside Workspace */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-4 h-14 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center space-x-4">
          <Link
            href="/playground"
            className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center text-sm font-medium bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg">
            <ArrowLeft size={16} className="mr-1" />
            Kembali
          </Link>

          <div className="hidden sm:block h-6 w-px bg-gray-300 dark:bg-slate-700"></div>

          <h1 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
            {challenge.title}
          </h1>
          <span className="bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 text-xs px-2 py-0.5 rounded-full font-bold ml-2 border border-orange-200 dark:border-orange-500/20 hidden sm:inline-block">
            {challenge.difficulty}
          </span>
        </div>

        <div>
          <button className="bg-gray-900 dark:bg-slate-800 hover:bg-black dark:hover:bg-slate-700 text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-sm transition-all focus:ring-2 focus:ring-gray-300 dark:focus:ring-slate-600 border border-transparent dark:border-slate-700">
            Kumpulkan (Submit)
          </button>
        </div>
      </header>

      {/* Workspace Area */}
      <div className="grow flex flex-col lg:flex-row overflow-hidden p-4 gap-4">
        {/* Intruksi Panel (1/4 width on desktop) */}
        <div className="w-full lg:w-1/4 flex flex-col space-y-4 overflow-y-auto custom-scrollbar">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 p-5 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center">
              <Info
                size={20}
                className="mr-2 text-blue-500 dark:text-blue-400"
              />
              Tantangan
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              {challenge.description}
            </p>

            <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-lg p-4">
              <h3 className="text-sm font-bold text-blue-900 dark:text-blue-400 mb-2 flex items-center">
                <Lightbulb size={16} className="mr-1.5" />
                Instruksi
              </h3>
              <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-2 list-disc list-inside">
                {challenge.instructions.map((inst, index) => (
                  <li key={index}>{inst}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Editor & Preview Panel (3/4 width on desktop) */}
        <div className="w-full lg:w-3/4 grow relative pb-8 lg:pb-0">
          <CodePlayground challenge={challenge} />
        </div>
      </div>
    </div>
  );
}
