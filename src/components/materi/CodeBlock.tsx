"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Highlight, themes } from "prism-react-renderer";

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  filename?: string;
}

export function CodeBlock({
  code,
  language = "javascript",
  showLineNumbers = true,
  filename,
}: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code: ", err);
    }
  };

  return (
    <div className="my-10 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10 border border-slate-800 bg-[#0f172a] text-sm md:text-base group">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#1e293b]/40 border-b border-slate-800/80 text-slate-400">
        <div className="flex items-center gap-2">
          {/* Mac-like traffic lights */}
          <div className="flex gap-2 mr-3 opacity-80 hover:opacity-100 transition-opacity cursor-default">
            <div className="w-3.5 h-3.5 rounded-full bg-red-400"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-400"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-green-400"></div>
          </div>
          <span className="text-xs font-mono font-medium text-slate-300 ml-2">
            {filename || language.toUpperCase()}
          </span>
        </div>

        <button
          onClick={copyToClipboard}
          className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white flex items-center gap-2"
          title="Salin kode">
          {isCopied ? (
            <>
              <Check size={16} className="text-green-400" />
              <span className="text-xs font-semibold text-green-400">
                Tersalin!
              </span>
            </>
          ) : (
            <Copy size={16} />
          )}
        </button>
      </div>

      <div className="relative overflow-x-auto custom-scrollbar">
        <Highlight
          theme={themes.nightOwl}
          code={code.trim()}
          language={language}>
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={`p-6 md:p-8 font-mono text-[13px] md:text-sm leading-relaxed ${className}`}
              style={{ ...style, backgroundColor: "transparent" }}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  {showLineNumbers && (
                    <span className="table-cell text-right pr-6 select-none opacity-40 text-xs text-slate-500">
                      {i + 1}
                    </span>
                  )}
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}
