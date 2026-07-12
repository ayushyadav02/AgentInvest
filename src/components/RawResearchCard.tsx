"use client";

import { useState } from "react";
import { ChevronDown, ScrollText } from "lucide-react";

interface RawResearchCardProps {
  researchData: string;
  analysisData: string;
}

export function RawResearchCard({ researchData, analysisData }: RawResearchCardProps) {
  const [open, setOpen] = useState<"analysis" | "research" | null>(null);
  const toggle = (tab: "analysis" | "research") => setOpen((p) => (p === tab ? null : tab));

  return (
    <div className="w-full max-w-5xl mx-auto mt-4 animate-in fade-in duration-700">
      <div className="bg-[#111] rounded-2xl border border-[#1f1f1f] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#1a1a1a] flex items-center gap-3 bg-[#0f0f0f]">
          <ScrollText className="w-4 h-4 text-[#444]" />
          <span className="text-xs font-bold text-[#555] uppercase tracking-widest">Raw Agent Output</span>
        </div>

        {/* Analysis */}
        <div className="border-b border-[#1a1a1a]">
          <button
            onClick={() => toggle("analysis")}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#141414] transition-colors text-left"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-[#aaa]">Structured Analysis</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#444] transition-transform duration-200 ${open === "analysis" ? "rotate-180" : ""}`} />
          </button>
          {open === "analysis" && (
            <div className="px-6 pb-5 pt-4 text-sm text-[#888] whitespace-pre-wrap leading-relaxed border-t border-[#1a1a1a] bg-[#0d0d0d]">
              {analysisData || "No data yet."}
            </div>
          )}
        </div>

        {/* Research */}
        <div>
          <button
            onClick={() => toggle("research")}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#141414] transition-colors text-left"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-[#aaa]">Raw Research Report</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-[#444] transition-transform duration-200 ${open === "research" ? "rotate-180" : ""}`} />
          </button>
          {open === "research" && (
            <div className="px-6 pb-5 pt-4 text-sm text-[#888] whitespace-pre-wrap leading-relaxed border-t border-[#1a1a1a] bg-[#0d0d0d]">
              {researchData || "No data yet."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
