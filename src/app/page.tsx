"use client";

import { useState } from "react";

const PRICING_TIERS = ["SMB (under $10K/year)", "Mid-Market ($10K-$100K/year)", "Enterprise ($100K+/year)"];
const DEMO_FORMATS = ["Live with a rep", "Recorded walkthrough", "Self-guided trial"];
const SALES_STRUCTURES = ["Solo sales rep", "Small team (2-5)", "Large team (5+)", "No dedicated sales team"];

function renderMarkdown(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) return <h2 key={i} className="text-xl font-bold text-white mt-7 mb-3">{trimmed.replace("## ","")}</h2>;
    if (trimmed.startsWith("### ")) return <h3 key={i} className="text-base font-bold text-emerald-300 mt-4 mb-2">{trimmed.replace("### ","")}</h3>;
    if (trimmed.startsWith("- ")) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">{trimmed.replace("- ","")}</li>;
    if (/^\d+\.\s/.test(trimmed)) return <li key={i} className="text-slate-300 text-sm ml-4 mb-1">{trimmed.replace(/^\d+\.\s/,"")}</li>;
    if (trimmed === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
  });
}

export default function Home() {
  const [productName, setProductName] = useState("");
  const [pricingTier, setPricingTier] = useState(PRICING_TIERS[0]);
  const [keyUseCases, setKeyUseCases] = useState("");
  const [demoFormat, setDemoFormat] = useState(DEMO_FORMATS[0]);
  const [salesTeamStructure, setSalesTeamStructure] = useState(SALES_STRUCTURES[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!productName.trim()) { setError("Please enter your product name."); return; }
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, pricingTier, keyUseCases, demoFormat, salesTeamStructure }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Generation failed."); return; }
      setResult(data.result);
      setDone(true);
    } catch { setError("Failed to connect."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      <header className="border-b border-white/10 sticky top-0 z-10 bg-slate-950/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">📋</span>
          <div>
            <h1 className="text-xl font-bold text-white">AI Demo Request Form Generator</h1>
            <p className="text-xs text-slate-400">Qualification forms · Progressive disclosure · DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Qualify More, Close Better 📋</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto mt-1">Generate high-converting demo request forms with progressive qualification questions and confirmation copy.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">
          <div>
            <label className="text-white font-semibold text-sm block mb-2">🏷️ Product Name *</label>
            <input value={productName} onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g. Acme Analytics Platform"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">💰 Pricing Tier</label>
              <select value={pricingTier} onChange={(e) => setPricingTier(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
                {PRICING_TIERS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎥 Demo Format</label>
              <select value={demoFormat} onChange={(e) => setDemoFormat(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
                {DEMO_FORMATS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🏢 Sales Team Structure</label>
              <select value={salesTeamStructure} onChange={(e) => setSalesTeamStructure(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
                {SALES_STRUCTURES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white font-semibold text-sm block mb-2">🎯 Key Use Cases</label>
              <input value={keyUseCases} onChange={(e) => setKeyUseCases(e.target.value)}
                placeholder="e.g. Reporting, analytics, forecasting"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400" />
            </div>
          </div>
          <button onClick={generate} disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin text-xl">⚙️</span> Generating demo form strategy...</> : <><span>📋</span> Generate Demo Form Strategy</>}
          </button>
        </div>

        {error && <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-5 py-3 text-red-300 text-sm">{error}</div>}

        {done && result && (
          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-emerald-500/10 border-b border-emerald-500/20">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📋</span>
                <p className="text-emerald-300 font-bold text-sm">Demo Request Form Strategy</p>
              </div>
              <button onClick={() => navigator.clipboard?.writeText(result)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs border border-white/10 transition-all">
                📋 Copy All
              </button>
            </div>
            <div className="px-6 py-5">
              {renderMarkdown(result)}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-slate-600">AI Demo Request Form Generator · DeepSeek · {new Date().getFullYear()}</p>
      </div>
    </main>
  );
}
