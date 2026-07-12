import {
  HeartPulse,
  TrendingUp,
  Swords,
  ShieldAlert,
  Newspaper,
  type LucideIcon,
} from "lucide-react";

interface Section {
  key: string;
  label: string;
  icon: LucideIcon;
  accent: string;
  iconBg: string;
  dot: string;
  cardBorder: string;
}

const SECTIONS: Section[] = [
  {
    key: "Financial Health",
    label: "Financial Health",
    icon: HeartPulse,
    accent: "text-green-400",
    iconBg: "bg-green-500/10 border-green-500/20 text-green-400",
    dot: "bg-green-500",
    cardBorder: "border-[#1a2a1a] hover:border-green-500/30",
  },
  {
    key: "Growth Trends",
    label: "Growth Trends",
    icon: TrendingUp,
    accent: "text-emerald-400",
    iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    dot: "bg-emerald-500",
    cardBorder: "border-[#1a2520] hover:border-emerald-500/30",
  },
  {
    key: "Competitive Position",
    label: "Competitive Position",
    icon: Swords,
    accent: "text-sky-400",
    iconBg: "bg-sky-500/10 border-sky-500/20 text-sky-400",
    dot: "bg-sky-500",
    cardBorder: "border-[#1a1f2a] hover:border-sky-500/30",
  },
  {
    key: "Risks",
    label: "Risks",
    icon: ShieldAlert,
    accent: "text-amber-400",
    iconBg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    dot: "bg-amber-500",
    cardBorder: "border-[#2a2010] hover:border-amber-500/30",
  },
  {
    key: "Recent News",
    label: "Recent News & Sentiment",
    icon: Newspaper,
    accent: "text-violet-400",
    iconBg: "bg-violet-500/10 border-violet-500/20 text-violet-400",
    dot: "bg-violet-500",
    cardBorder: "border-[#1e1a2a] hover:border-violet-500/30",
  },
];

function parseSections(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  const headingPattern = /^(?:\*{1,2}(?:\d+\.\s*)?([A-Z][^\n*]+?)\*{1,2}|#{1,3}\s*(?:\d+\.\s*)?([A-Z][^\n]+))\s*$/gm;
  const matches: Array<{ title: string; index: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = headingPattern.exec(text)) !== null) {
    const title = (m[1] || m[2]).trim();
    matches.push({ title, index: m.index + m[0].length });
  }
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length
      ? matches[i + 1].index - matches[i + 1].title.length - 5
      : text.length;
    result[matches[i].title] = text.slice(start, end).trim();
  }
  return result;
}

function findSectionContent(parsed: Record<string, string>, sectionKey: string): string {
  if (parsed[sectionKey]) return parsed[sectionKey];
  const keyLower = sectionKey.toLowerCase();
  let bestKey = "";
  let bestScore = 0;
  for (const key of Object.keys(parsed)) {
    const keyWords = keyLower.split(/\s+/);
    const candidateLower = key.toLowerCase();
    const score = keyWords.filter((w) => candidateLower.includes(w)).length;
    if (score > bestScore) { bestScore = score; bestKey = key; }
  }
  return bestScore > 0 ? parsed[bestKey] : "";
}

function renderContent(raw: string): string[] {
  return raw
    .split("\n")
    .map((l) => l.replace(/^\s*[-*•]\s*/, "").replace(/\*\*/g, "").trim())
    .filter(Boolean);
}

interface AnalysisCardsProps {
  analysisData: string;
}

export function AnalysisCards({ analysisData }: AnalysisCardsProps) {
  if (!analysisData) return null;
  const parsed = parseSections(analysisData);

  return (
    <div className="w-full max-w-5xl mx-auto mt-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-sm font-bold text-[#555] uppercase tracking-widest mb-5 flex items-center gap-2">
        <span className="w-4 h-0.5 rounded-full bg-green-500 inline-block" />
        Detailed Analysis
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SECTIONS.map((section) => {
          const raw = findSectionContent(parsed, section.key);
          const lines = raw ? renderContent(raw) : [];
          const Icon = section.icon;
          const hasData = lines.length > 0;

          return (
            <div
              key={section.key}
              className={`bg-[#111] rounded-2xl p-5 border transition-all duration-200 hover:shadow-lg ${section.cardBorder}`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${section.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className={`font-semibold text-sm ${section.accent}`}>
                  {section.label}
                </h3>
              </div>

              {/* Lines */}
              {hasData ? (
                <ul className="space-y-2">
                  {lines.slice(0, 6).map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#999] leading-relaxed">
                      <span className={`mt-2 w-1 h-1 rounded-full shrink-0 ${section.dot}`} />
                      {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#444] italic">No data parsed.</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
