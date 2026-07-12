"use client";

import { CheckCircle2, Loader2, Zap } from "lucide-react";

export type AgentStep = "research" | "analyze" | "decide" | "complete";

interface LoadingDialogProps {
  isOpen: boolean;
  currentStep: AgentStep | null;
  company: string;
}

const steps = [
  { id: "research", label: "Gathering Intelligence", desc: "Researching financials, market position & news" },
  { id: "analyze",  label: "Analyzing Signals",      desc: "Running quantitative & qualitative analysis" },
  { id: "decide",   label: "Formulating Verdict",    desc: "Synthesizing data into investment decision" },
];

export function LoadingDialog({ isOpen, currentStep, company }: LoadingDialogProps) {
  if (!isOpen) return null;

  const currentIndex = currentStep === "complete" ? 3 : steps.findIndex((s) => s.id === currentStep);

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop bg-black/70">
      {/* Modal card */}
      <div className="relative w-full max-w-md mx-4 bg-[#111] border border-[#2a2a2a] rounded-2xl shadow-2xl overflow-hidden">
        {/* Green top accent bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-green-500 to-transparent" />

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center glow-green">
              <Zap className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-xs text-[#666] uppercase tracking-widest font-medium">Researching</p>
              <h2 className="text-lg font-bold text-white truncate">{company}</h2>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-5">
            {steps.map((step, index) => {
              const isCompleted = index < currentIndex;
              const isCurrent   = index === currentIndex;
              const isPending   = index > currentIndex;

              return (
                <div key={step.id} className="flex items-start gap-4">
                  {/* Step indicator */}
                  <div className="relative mt-0.5 shrink-0">
                    {isCompleted ? (
                      <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      </div>
                    ) : isCurrent ? (
                      <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/60 flex items-center justify-center glow-green">
                        <Loader2 className="w-4 h-4 text-green-400 animate-spin" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center">
                        <span className="text-xs text-[#555] font-bold">{index + 1}</span>
                      </div>
                    )}
                    {/* Connector line */}
                    {index < steps.length - 1 && (
                      <div className={`absolute left-1/2 -translate-x-1/2 top-8 w-px h-5 transition-colors duration-500 ${isCompleted ? "bg-green-500/40" : "bg-[#2a2a2a]"}`} />
                    )}
                  </div>

                  {/* Step text */}
                  <div className="flex-1 pt-0.5">
                    <p className={`text-sm font-semibold transition-colors duration-300 ${isCompleted || isCurrent ? "text-white" : "text-[#444]"}`}>
                      {step.label}
                    </p>
                    <p className={`text-xs mt-0.5 transition-colors duration-300 ${isCurrent ? "text-green-400/80" : isCompleted ? "text-[#555]" : "text-[#333]"}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer note */}
          <p className="mt-8 text-center text-xs text-[#444]">
            This takes ~60–90 seconds · Powered by Gemini
          </p>
        </div>

        {/* Animated bottom progress bar */}
        <div className="h-0.5 w-full bg-[#1a1a1a]">
          <div
            className="h-full bg-gradient-to-r from-green-600 to-green-400 transition-all duration-1000 ease-in-out"
            style={{ width: `${Math.max(5, (Math.max(0, currentIndex) / steps.length) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
