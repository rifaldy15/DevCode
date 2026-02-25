"use client";

import React, { useState, useEffect } from "react";
import Editor from "react-simple-code-editor";
import { Highlight, themes } from "prism-react-renderer";
import { Play, CheckCircle2, RotateCcw } from "lucide-react";
import { ChallengeData } from "@/data/challengesIndex";

interface CodePlaygroundProps {
  challenge: ChallengeData;
}

export function CodePlayground({ challenge }: CodePlaygroundProps) {
  const [html, setHtml] = useState(challenge.initialCode.html || "");
  const [css, setCss] = useState(challenge.initialCode.css || "");
  const [js, setJs] = useState(challenge.initialCode.js || "");
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");

  // The actual srcDoc that will be injected into the iframe
  const [srcDoc, setSrcDoc] = useState("");

  // Update iframe content after a brief delay (debounce)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(`
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: sans-serif; }
              ${css}
            </style>
          </head>
          <body>
            ${html}
            <script>
              ${js}
            </script>
          </body>
        </html>
      `);
    }, 500); // 500ms debounce

    return () => clearTimeout(timeout);
  }, [html, css, js]);

  const handleReset = () => {
    if (confirm("Yakin ingin mereset kode ke awal?")) {
      setHtml(challenge.initialCode.html || "");
      setCss(challenge.initialCode.css || "");
      setJs(challenge.initialCode.js || "");
    }
  };

  const highlightCode = (code: string, language: any) => (
    <Highlight theme={themes.nightOwl} code={code} language={language}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <React.Fragment>
          {tokens.map((line, i) => (
            <div {...getLineProps({ line, key: i })}>
              {line.map((token, key) => (
                <span {...getTokenProps({ token, key })} />
              ))}
            </div>
          ))}
        </React.Fragment>
      )}
    </Highlight>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-[600px] border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
      {/* LEFT PANEL: Editor */}
      <div className="w-full lg:w-1/2 flex flex-col border-r border-gray-200 dark:border-slate-800">
        {/* Editor Tabs & Actions */}
        <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-700">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab("html")}
              className={`px-3 py-1.5 text-sm font-mono rounded-md transition-colors ${activeTab === "html" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}>
              index.html
            </button>
            <button
              onClick={() => setActiveTab("css")}
              className={`px-3 py-1.5 text-sm font-mono rounded-md transition-colors ${activeTab === "css" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}>
              style.css
            </button>
            <button
              onClick={() => setActiveTab("js")}
              className={`px-3 py-1.5 text-sm font-mono rounded-md transition-colors ${activeTab === "js" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}>
              script.js
            </button>
          </div>

          <button
            onClick={handleReset}
            className="text-slate-400 hover:text-white p-1.5 rounded bg-slate-800 transition-colors"
            title="Reset Kode">
            <RotateCcw size={16} />
          </button>
        </div>

        {/* Editor Area */}
        <div className="grow bg-[#011627] overflow-y-auto relative">
          <div className="absolute top-0 left-0 w-full h-full">
            {activeTab === "html" && (
              <Editor
                value={html}
                onValueChange={setHtml}
                highlight={(code) => highlightCode(code, "markup")}
                padding={16}
                style={{
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  fontSize: 14,
                  minHeight: "100%",
                  color: "#d6deeb",
                }}
                className="w-full h-full min-h-[300px]"
              />
            )}

            {activeTab === "css" && (
              <Editor
                value={css}
                onValueChange={setCss}
                highlight={(code) => highlightCode(code, "css")}
                padding={16}
                style={{
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  fontSize: 14,
                  minHeight: "100%",
                  color: "#d6deeb",
                }}
                className="w-full h-full min-h-[300px]"
              />
            )}

            {activeTab === "js" && (
              <Editor
                value={js}
                onValueChange={setJs}
                highlight={(code) => highlightCode(code, "javascript")}
                padding={16}
                style={{
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  fontSize: 14,
                  minHeight: "100%",
                  color: "#d6deeb",
                }}
                className="w-full h-full min-h-[300px]"
              />
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Preview */}
      <div className="w-full lg:w-1/2 flex flex-col bg-white dark:bg-slate-900">
        {/* Preview Header */}
        <div className="flex items-center justify-between bg-gray-50 dark:bg-slate-800 px-4 py-2 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-600 dark:text-gray-300">
            <Play size={16} className="text-green-500 dark:text-green-400" />
            <span>Live Preview</span>
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 bg-white dark:bg-slate-900 px-2 py-1 rounded border border-gray-200 dark:border-slate-700">
            Auto-refresh: ON
          </div>
        </div>

        {/* Iframe Output */}
        <div className="grow bg-white dark:bg-slate-900 relative min-h-[300px]">
          {/* Note: iframe content itself is isolated, so we set bg-white inline generally to ensure preview logic behaves identical to light mode for the actual user code */}
          <iframe
            srcDoc={srcDoc}
            title="Live Preview"
            sandbox="allow-scripts allow-modals"
            className="w-full h-full absolute top-0 left-0 border-0"
            style={{ backgroundColor: "white" }}
          />
        </div>
      </div>
    </div>
  );
}
