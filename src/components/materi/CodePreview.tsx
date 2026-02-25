"use client";

import React from "react";
import { Play } from "lucide-react";

interface CodePreviewProps {
  code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
  return (
    <div className="my-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
      <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
          <Play size={14} className="text-green-500 fill-green-500" />
          Live Preview
        </div>
        <div className="flex gap-1.5 opacity-30 cursor-default">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
        </div>
      </div>
      <div className="p-0 bg-white">
        <iframe
          srcDoc={code}
          className="w-full min-h-[200px] border-none bg-white p-4 custom-scrollbar"
          title="Live Preview"
          style={{
            colorScheme: "light",
          }} /* Ensure iframe renders with light mode text by default */
        />
      </div>
    </div>
  );
}
