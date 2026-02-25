import React from "react";
import { CHALLENGES } from "@/data/challengesIndex";
import { ChallengeCard } from "@/components/playground/ChallengeCard";
import { Navbar } from "@/components/layout/Navbar";
import { Gamepad2 } from "lucide-react";

export const metadata = {
  title: "Playground | DevCode",
  description: "Interactive coding challenges and playground.",
};

export default function PlaygroundLandingPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12">
        {/* Header Section */}
        <section className="bg-white border-b border-gray-200 shadow-sm relative overflow-hidden py-16">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-orange-100 rounded-2xl text-orange-600">
                <Gamepad2 size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Coding <span className="text-orange-500">Playground</span>
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mt-4">
              Asah logikamu dengan tantangan _real-time_. Ketik kodenya, lihat
              hasilnya secara langsung, dan level-up skill kodingmu!
            </p>
          </div>
        </section>

        {/* Challenges Grid */}
        <section className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Daftar Tantangan
              </h2>
              <p className="text-gray-500 select-none">
                Pilih tantangan sesuai bahasamu.
              </p>
            </div>
            {/* Add filters here in future if needed */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHALLENGES.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
