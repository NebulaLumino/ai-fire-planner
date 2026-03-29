"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

export default function Home() {
  const [form, setForm] = useState({
    currentAge: "",
    targetFireAge: "",
    annualIncome: "",
    annualExpenses: "",
    currentSavings: "",
    currentInvestments: "",
    assetAllocation: "",
    housingSituation: "",
    passiveIncome: "",
    riskTolerance: "",
    postFiGoals: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        system:
          "You are a thoughtful FIRE (Financial Independence / Early Retirement) planning advisor. Generate a personalized financial independence roadmap based on the user's inputs. Include concrete numbers (FIRE number, savings targets, coast number), but also explore the life design dimension of FI — what will you actually do with your freedom? Be encouraging but realistic. Format with clear markdown headings and structured sections.",
        prompt: `Create a comprehensive Financial Independence / Early Retirement (FIRE) planning package based on the following information:

**Current Age:** ${form.currentAge}
**Target FIRE Age:** ${form.targetFireAge}
**Annual Income:** ${form.annualIncome}
**Annual Expenses:** ${form.annualExpenses}
**Current Savings:** ${form.currentSavings}
**Current Investments:** ${form.currentInvestments}
**Asset Allocation (if any):** ${form.assetAllocation}
**Housing Situation:** ${form.housingSituation}
**Passive Income Streams (current or potential):** ${form.passiveIncome}
**Risk Tolerance:** ${form.riskTolerance}
**What You Want to Do Post-FI:** ${form.postFiGoals}

Please generate:
1. **Personalized FIRE Number & Target Date** — Your specific number (25x annual expenses) and realistic target date
2. **Current Savings Gap Analysis** — How far you are from FIRE and what monthly savings are needed to close the gap
3. **Monthly Savings Target** — Specific monthly savings required to hit your target
4. **Coast Number & When You Reach It** — The point at which your investments will grow to FIRE without additional savings
5. **Withdrawal Rate Analysis** — Is the 4% rule sustainable for you? Alternative strategies
6. **Side Income Accelerator Recommendations** — How to generate additional income to accelerate FI
7. **Post-FI Life Design Sketch** — What does your life look like after financial independence?
8. **Annual Milestones to FI** — Year-by-year targets and checkpoints
9. **Key Decision Points Along the Way** — Critical moments and trade-offs to prepare for`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1
            className="text-4xl font-bold mb-3"
            style={{ color: "#a855f7" }}
          >
            Financial Freedom & FIRE Planner
          </h1>
          <p className="text-gray-400 text-lg">
            Your roadmap to financial independence and early retirement
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Age
              </label>
              <input
                type="text"
                name="currentAge"
                value={form.currentAge}
                onChange={handleChange}
                required
                placeholder="e.g. 30"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Target FIRE Age
              </label>
              <input
                type="text"
                name="targetFireAge"
                value={form.targetFireAge}
                onChange={handleChange}
                required
                placeholder="e.g. 45"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Annual Income ($)
              </label>
              <input
                type="text"
                name="annualIncome"
                value={form.annualIncome}
                onChange={handleChange}
                required
                placeholder="e.g. 85000"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Annual Expenses ($)
              </label>
              <input
                type="text"
                name="annualExpenses"
                value={form.annualExpenses}
                onChange={handleChange}
                required
                placeholder="e.g. 45000"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Savings ($)
              </label>
              <input
                type="text"
                name="currentSavings"
                value={form.currentSavings}
                onChange={handleChange}
                required
                placeholder="e.g. 25000"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Investments ($)
              </label>
              <input
                type="text"
                name="currentInvestments"
                value={form.currentInvestments}
                onChange={handleChange}
                required
                placeholder="e.g. 40000"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Housing Situation
              </label>
              <select
                name="housingSituation"
                value={form.housingSituation}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="" className="bg-gray-900">Select...</option>
                <option value="Renting" className="bg-gray-900">Renting</option>
                <option value="Owner with mortgage" className="bg-gray-900">Owner with mortgage</option>
                <option value="Owner, mortgage-free" className="bg-gray-900">Owner, mortgage-free</option>
                <option value="Living with family" className="bg-gray-900">Living with family</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Risk Tolerance
              </label>
              <select
                name="riskTolerance"
                value={form.riskTolerance}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="" className="bg-gray-900">Select...</option>
                <option value="Conservative (bonds, cash-heavy)" className="bg-gray-900">Conservative</option>
                <option value="Moderate (60/40 stocks/bonds)" className="bg-gray-900">Moderate</option>
                <option value="Aggressive (mostly stocks)" className="bg-gray-900">Aggressive</option>
                <option value="Very aggressive (100% stocks)" className="bg-gray-900">Very aggressive</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Asset Allocation (if any)
              </label>
              <input
                type="text"
                name="assetAllocation"
                value={form.assetAllocation}
                onChange={handleChange}
                placeholder="e.g. 80% stocks, 20% bonds"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Passive Income Streams (current or potential)
              </label>
              <input
                type="text"
                name="passiveIncome"
                value={form.passiveIncome}
                onChange={handleChange}
                placeholder="e.g. Rental income, side business, royalties"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              What Do You Want to Do Post-FI?
            </label>
            <textarea
              name="postFiGoals"
              value={form.postFiGoals}
              onChange={handleChange}
              rows={3}
              placeholder="Describe your ideal life after financial independence..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: "#a855f7" }}
          >
            {loading ? "Calculating Your FIRE Plan..." : "Generate FIRE Planning Package"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-4 text-red-400 mb-6">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <h2
              className="text-2xl font-bold mb-6"
              style={{ color: "#a855f7" }}
            >
              Your FIRE Planning Package
            </h2>
            <div className="prose prose-invert prose-purple max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
