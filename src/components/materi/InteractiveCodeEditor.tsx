"use client";

import React, { useState, useEffect } from "react";
import Editor from "react-simple-code-editor";
import { Highlight, themes } from "prism-react-renderer";
import { RotateCcw, Code2, Play, Terminal } from "lucide-react";

interface InteractiveCodeEditorProps {
  initialCode: string;
  language?: string;
  hidePreview?: boolean;
  htmlContext?: string; // Khusus untuk CSS/JS agar ada kerangka visualnya
}

export function InteractiveCodeEditor({
  initialCode,
  language = "html",
  hidePreview = false,
  htmlContext = "",
}: InteractiveCodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [key, setKey] = useState(0);

  const getSrcDoc = () => {
    if (hidePreview) return "";

    if (language === "css") {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background-color: #f8fafc; }
              ${code}
            </style>
          </head>
          <body>
            ${htmlContext || '<div class="box">Elemen Contoh</div>'}
          </body>
        </html>
      `;
    } else if (language === "javascript" || language === "js") {
      return `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: monospace; padding: 20px; background: #fff; color: #333; margin: 0; }
              #console-output { background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; min-height: 60px; white-space: pre-wrap; font-size: 14px; }
              .log-line { border-bottom: 1px solid #f1f5f9; padding: 6px 0; color: #334155; }
              .log-line:last-child { border-bottom: none; }
              .log-error { color: #ef4444; font-weight: bold; }
            </style>
          </head>
          <body>
            ${htmlContext ? `<div>${htmlContext}</div><hr style="margin:20px 0;border:1px solid #e2e8f0;"/>` : ""}
            <div style="margin-bottom: 10px; color: #64748b; font-weight: bold; font-family: sans-serif; font-size: 12px; text-transform: uppercase;">Console Output:</div>
            <div id="console-output"></div>
            <script>
              const consoleOut = document.getElementById('console-output');
              const originalLog = console.log;
              const originalError = console.error;
              
              console.log = function(...args) {
                const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : a).join(' ');
                consoleOut.innerHTML += '<div class="log-line">👉 ' + msg + '</div>';
                originalLog.apply(console, args);
              };
              
              console.error = function(...args) {
                const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : a).join(' ');
                consoleOut.innerHTML += '<div class="log-line log-error">❌ ' + msg + '</div>';
                originalError.apply(console, args);
              };
              
              try {
                ${code}
              } catch (e) {
                console.error(e.message);
              }
            </script>
          </body>
        </html>
      `;
    }

    // Default HTML
    return code + (htmlContext ? `\n${htmlContext}` : "");
  };

  const srcDoc = getSrcDoc();

  const highlight = (code: string) => (
    <Highlight theme={themes.vsDark} code={code} language={language as any}>
      {({ tokens, getLineProps, getTokenProps }) => (
        <>
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ line })}>
              <span className="text-slate-500/50 select-none mr-4 text-xs inline-block w-4 text-right">
                {i + 1}
              </span>
              {line.map((token, key) => (
                <span key={key} {...getTokenProps({ token })} />
              ))}
            </div>
          ))}
        </>
      )}
    </Highlight>
  );

  const handleReset = () => {
    setCode(initialCode);
    setKey((prev) => prev + 1);
  };

  return (
    <div className="my-10 rounded-xl overflow-hidden shadow-2xl border border-slate-300/80 bg-white flex flex-col w-full">
      {/* Top Window Bar */}
      <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-black">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-green-500 shadow-inner"></div>
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-[11px] font-semibold tracking-wider font-mono">
          <Terminal size={14} className="text-sky-400" />
          <span>playground.{language === "javascript" ? "js" : language}</span>
        </div>
        <div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded"
            title="Kembalikan kode ke awal">
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col w-full">
        {/* Code Editor Section */}
        <div
          className={`bg-[#1E1E1E] w-full flex flex-col ${!hidePreview ? "border-b-[6px] border-slate-200" : ""}`}>
          <div className="bg-[#2D2D2D] px-4 py-2 border-b border-[#404040] text-[11px] font-bold text-slate-300 flex items-center gap-2 uppercase tracking-widest shadow-sm">
            <Code2 size={16} className="text-orange-400" />
            Editable Code
          </div>
          <div className="p-4 overflow-auto min-h-[200px] max-h-[500px] w-full relative text-sm font-mono scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={highlight}
              padding={0}
              style={{
                fontFamily:
                  'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
                fontSize: 14,
                backgroundColor: "transparent",
                color: "#d4d4d4",
                minHeight: "100%",
              }}
              textareaClassName="focus:outline-none"
            />
          </div>
        </div>

        {/* Live Preview Section (Conditional) */}
        {!hidePreview && (
          <div className="w-full bg-white flex flex-col">
            <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-[11px] font-bold text-slate-600 flex items-center gap-2 uppercase tracking-widest">
              <Play size={15} className="text-green-500 fill-green-500" />
              Live Result
            </div>
            <div className="w-full min-h-[300px] p-0 relative bg-white">
              <iframe
                key={key}
                srcDoc={srcDoc}
                className="w-full h-full min-h-[300px] border-none absolute inset-0"
                title="Live Result"
                sandbox="allow-scripts allow-popups allow-modals"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
