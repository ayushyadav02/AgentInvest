"use client";

import { useState } from "react";
import { HeroSearch } from "@/components/HeroSearch";
import { LoadingDialog, type AgentStep } from "@/components/LoadingDialog";
import { VerdictCard } from "@/components/VerdictCard";
import { RawResearchCard } from "@/components/RawResearchCard";
import { AnalysisCards } from "@/components/AnalysisCards";

export default function Home() {
  const [isLoading, setIsLoading]       = useState(false);
  const [currentStep, setCurrentStep]   = useState<AgentStep | null>(null);
  const [error, setError]               = useState<string | null>(null);
  const [searchedCompany, setSearched]  = useState("");
  const [researchData, setResearch]     = useState("");
  const [analysisData, setAnalysis]     = useState("");
  const [verdict, setVerdict]           = useState<any>(null);

  const handleSearch = async (company: string) => {
    setIsLoading(true);
    setCurrentStep("research");
    setError(null);
    setResearch("");
    setAnalysis("");
    setVerdict(null);
    setSearched(company);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company }),
      });

      if (!response.ok) throw new Error("Failed to start research.");

      const reader  = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");
      if (!reader) throw new Error("No reader available");

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        for (const line of chunk.split("\n\n")) {
          if (!line.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(line.substring(6));
            if (data.type === "progress") {
              setCurrentStep(data.node as AgentStep);
              if (data.data?.researchData) setResearch(data.data.researchData);
              if (data.data?.analysisData) setAnalysis(data.data.analysisData);
              if (data.data?.verdict)      setVerdict(data.data.verdict);
            } else if (data.type === "complete") {
              setCurrentStep("complete");
            } else if (data.type === "error") {
              setError(data.message);
              setIsLoading(false);
              return;
            }
          } catch { /* skip malformed chunks */ }
        }
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen pb-24">
      {/* Loading modal — shown while isLoading, disappears when done */}
      <LoadingDialog
        isOpen={isLoading}
        currentStep={currentStep}
        company={searchedCompany}
      />

      {/* Header */}
      <header className="w-full h-16 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-[#1f1f1f] sticky top-0 z-40 flex items-center px-6">
        <div className="font-bold text-base text-white flex items-center gap-2.5">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/30">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <span>AgentInvest</span>
          <span className="ml-1 text-[10px] text-green-500 border border-green-500/30 rounded px-1.5 py-0.5 font-semibold tracking-wider">BETA</span>
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-5xl">
        <HeroSearch onSearch={handleSearch} isLoading={isLoading} />

        {error && (
          <div className="w-full max-w-5xl mx-auto mt-4 p-4 bg-red-950/50 text-red-400 rounded-2xl border border-red-900/50 text-center animate-in fade-in text-sm">
            ⚠ {error}
          </div>
        )}

        {/* Results — only shown after loading completes */}
        {verdict && !isLoading && (
          <div className="space-y-0">
            <VerdictCard verdict={verdict} company={searchedCompany} />
            <AnalysisCards analysisData={analysisData} />
            <RawResearchCard researchData={researchData} analysisData={analysisData} />
          </div>
        )}
      </div>
    </main>
  );
}
