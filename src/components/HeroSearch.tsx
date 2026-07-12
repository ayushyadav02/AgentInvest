import { Search } from "lucide-react";

interface HeroSearchProps {
  onSearch: (company: string) => void;
  isLoading: boolean;
}

export function HeroSearch({ onSearch, isLoading }: HeroSearchProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-24 text-center">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium uppercase tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        AI-Powered Research Agent
      </div>

      <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white">
        AI Investment{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
          Research
        </span>
      </h1>

      <p className="max-w-xl text-base text-[#888] leading-relaxed">
        Deep dive into any company. Our autonomous agent researches fundamentals,
        analyzes market position, and delivers an objective investment verdict.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const company = fd.get("company") as string;
          if (company.trim()) onSearch(company.trim());
        }}
        className="relative w-full max-w-lg mt-4 flex items-center"
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          <Search className="w-5 h-5 text-[#555]" />
        </div>
        <input
          type="text"
          name="company"
          placeholder="Enter a company name (e.g. Apple, Tesla)"
          required
          disabled={isLoading}
          className="block w-full pl-12 pr-36 py-4 text-base text-white bg-[#161616] border border-[#2a2a2a] rounded-2xl focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all placeholder:text-[#444] outline-none disabled:opacity-50"
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-black bg-green-400 hover:bg-green-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-green-500/20"
          >
            {isLoading ? "Running…" : "Research"}
          </button>
        </div>
      </form>
    </div>
  );
}
