"use client";

import { TrendingUp, ShieldAlert, CheckCircle2, BarChart3 } from "lucide-react";

interface VerdictCardProps {
  verdict: {
    decision: "INVEST" | "PASS";
    confidence: number;
    reasoning: string[];
  };
  company?: string;
}

export function VerdictCard({ verdict, company }: VerdictCardProps) {
  const isInvest = verdict.decision === "INVEST";

  return (
    <div className="w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Verdict banner */}
      <div className={`rounded-3xl p-8 mb-4 relative overflow-hidden border ${isInvest ? "bg-gradient-to-br from-[#0d1f0d] to-[#0a1a12] border-green-500/30" : "bg-gradient-to-br from-[#1f1500] to-[#1a1000] border-amber-500/30"}`}>
        {/* Decorative glows */}
        <div className={`absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-20 ${isInvest ? "bg-green-500" : "bg-amber-500"}`} />
        <div className={`absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-10 ${isInvest ? "bg-green-400" : "bg-amber-400"}`} />

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left: verdict */}
          <div className="flex items-center gap-5">
            <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0 ${isInvest ? "bg-green-500/10 border-green-500/40" : "bg-amber-500/10 border-amber-500/40"}`}>
              {isInvest
                ? <TrendingUp className="w-8 h-8 text-green-400" />
                : <ShieldAlert className="w-8 h-8 text-amber-400" />
              }
            </div>
            <div>
              <p className="text-[#666] text-xs font-semibold uppercase tracking-widest mb-1">
                Final Verdict{company ? ` · ${company}` : ""}
              </p>
              <h2 className={`text-4xl font-black tracking-tight ${isInvest ? "text-green-400" : "text-amber-400"}`}>
                {verdict.decision}
              </h2>
            </div>
          </div>

          {/* Right: confidence */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-[#666] text-xs font-semibold uppercase tracking-widest flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" /> Confidence
            </p>
            <div className="flex items-baseline gap-1">
              <span className={`text-5xl font-black ${isInvest ? "text-green-400" : "text-amber-400"}`}>
                {verdict.confidence}
              </span>
              <span className="text-[#555] text-lg font-semibold">/ 100</span>
            </div>
            <div className="w-40 h-1.5 rounded-full bg-[#222]">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${isInvest ? "bg-green-500" : "bg-amber-500"}`}
                style={{ width: `${verdict.confidence}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reasoning grid */}
      <div className="bg-[#111] rounded-2xl p-6 border border-[#1f1f1f]">
        <h3 className="text-xs font-bold text-[#555] uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className={`w-4 h-0.5 rounded-full inline-block ${isInvest ? "bg-green-500" : "bg-amber-500"}`} />
          Key Reasoning
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {verdict.reasoning.map((reason, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#161616] border border-[#222]">
              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isInvest ? "text-green-500" : "text-amber-500"}`} />
              <p className="text-sm text-[#ccc] leading-relaxed">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
