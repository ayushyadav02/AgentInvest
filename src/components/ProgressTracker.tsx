import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type AgentStep = "research" | "analyze" | "decide" | "complete";

interface ProgressTrackerProps {
  currentStep: AgentStep | null;
}

const steps = [
  { id: "research", label: "Gathering Intelligence" },
  { id: "analyze", label: "Analyzing Signals" },
  { id: "decide", label: "Formulating Verdict" },
];

export function ProgressTracker({ currentStep }: ProgressTrackerProps) {
  if (!currentStep) return null;

  const currentIndex = currentStep === "complete" ? 3 : steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="w-full max-w-5xl mx-auto py-8 mb-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between relative">
        {/* Connecting line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-200 -z-10" />
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-indigo-500 -z-10 transition-all duration-700 ease-in-out" 
          style={{ width: `${(Math.max(0, currentIndex) / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div key={step.id} className="flex flex-col items-center gap-3 bg-slate-50 px-4">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-slate-50",
                  isCompleted ? "text-indigo-600 bg-indigo-50 border-2 border-indigo-600" : 
                  isCurrent ? "text-indigo-600 border-2 border-indigo-600 shadow-sm" : 
                  "border-2 border-slate-200 text-slate-300"
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 fill-indigo-600 text-white" />
                ) : isCurrent ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Circle className="w-5 h-5" />
                )}
              </div>
              <span className={cn(
                "text-sm font-medium transition-colors duration-300",
                isCompleted || isCurrent ? "text-slate-900" : "text-slate-400"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
