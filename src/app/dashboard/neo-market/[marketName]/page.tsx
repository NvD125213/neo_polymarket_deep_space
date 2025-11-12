"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  ExternalLink,
  Info,
  Calendar,
  DollarSign,
  Share2,
  Bookmark,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  market,
  outcomes,
  orderBook,
  chartData,
} from "../../../../../mocks/marketDetail";

export default function MarketDetailPage() {
  const params = useParams();
  const { marketName } = params as any;

  const [selectedOutcome, setSelectedOutcome] = useState("yes");
  const [betAmount, setBetAmount] = useState("");
  const [activeTab, setActiveTab] = useState("chart");

  const selectedOutcomeData = outcomes.find((o) => o.id === selectedOutcome);

  return (
    <div className="min-h-screen dark:text-white text-black">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-500/20 dark:text-blue-300 text-blue-600 rounded-full text-sm font-medium border border-blue-500/30">
              {market.category}
            </span>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Calendar className="w-4 h-4" />
              <span>Ends {market.ends}</span>
            </div>
          </div>

          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-4 leading-tight">
                {market.question}
              </h1>
              <div className="flex items-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  <span>Volume: {market.volume}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{market.participants} traders</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  <span>Liquidity: {market.liquidity}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 dark:dark:bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-800 transition-all">
                <Share2 className="w-5 h-5 text-slate-400" />
              </button>
              <button className="p-2 dark:dark:bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-800 transition-all">
                <Bookmark className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Chart & Info */}
          <div className="col-span-8 space-y-6">
            {/* Outcomes Summary */}
            <div className="grid grid-cols-2 gap-4">
              {outcomes.map((outcome) => (
                <div
                  key={outcome.id}
                  className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedOutcome === outcome.id
                      ? outcome.color === "emerald"
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-rose-500 bg-rose-500/10"
                      : "border-slate-700/50 dark:bg-slate-900/50 hover:border-slate-600"
                  }`}
                  onClick={() => setSelectedOutcome(outcome.id)}>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-lg font-bold ${
                        outcome.color === "emerald"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}>
                      {outcome.label}
                    </span>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        outcome.trend === "up"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}>
                      {outcome.trend === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{outcome.change}</span>
                    </div>
                  </div>
                  <div
                    className={`text-4xl font-bold mb-2 ${
                      outcome.color === "emerald"
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}>
                    {outcome.probability}%
                  </div>
                  <div className="text-sm text-slate-400">
                    {outcome.shares} shares • Avg {outcome.avgPrice}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="dark:bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Probability Over Time</h2>
                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm bg-slate-800 rounded-lg text-slate-300">
                    1D
                  </button>
                  <button className="px-3 py-1 text-sm bg-blue-500 rounded-lg text-white">
                    1W
                  </button>
                  <button className="px-3 py-1 text-sm bg-slate-800 rounded-lg text-slate-300">
                    1M
                  </button>
                  <button className="px-3 py-1 text-sm bg-slate-800 rounded-lg text-slate-300">
                    All
                  </button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorYes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorNo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #475569",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="yes"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorYes)"
                  />
                  <Area
                    type="monotone"
                    dataKey="no"
                    stroke="#f43f5e"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorNo)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Description */}
            <div className="dark:bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Market Details</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                {market.description}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50 text-sm">
                <div>
                  <span className="text-slate-400">Creator:</span>
                  <span className="ml-2 text-white">{market.creator}</span>
                </div>
                <div>
                  <span className="text-slate-400">Created:</span>
                  <span className="ml-2 text-white">{market.created}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Trading Panel */}
          <div className="col-span-4">
            <div className="dark:bg-slate-900/50 border border-slate-700/50 rounded-xl p-6 sticky top-6">
              <h2 className="text-xl font-bold mb-6">Place Order</h2>

              {/* Outcome Selection */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {outcomes.map((outcome) => (
                  <button
                    key={outcome.id}
                    onClick={() => setSelectedOutcome(outcome.id)}
                    className={`p-4 rounded-xl font-bold transition-all ${
                      selectedOutcome === outcome.id
                        ? outcome.color === "emerald"
                          ? "bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500"
                          : "bg-rose-500/20 text-rose-400 border-2 border-rose-500"
                        : "dark:bg-slate-800/50 text-slate-300 border-2 border-slate-700/50 hover:border-slate-600"
                    }`}>
                    {outcome.label}
                  </button>
                ))}
              </div>

              {/* Amount Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 dark:bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
              </div>

              {/* Order Summary */}
              {betAmount && (
                <div className="mb-6 p-4 dark:bg-slate-800/50 rounded-xl space-y-2 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Avg price</span>
                    <span className="text-white font-medium">
                      ${selectedOutcomeData?.avgPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shares</span>
                    <span className="text-white font-medium">
                      {(
                        parseFloat(betAmount) /
                        parseFloat(
                          selectedOutcomeData?.avgPrice?.replace("$", "") || "1"
                        )
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400 pt-2 border-t border-slate-700/50">
                    <span>Potential return</span>
                    <span className="text-emerald-400 font-bold">
                      ${(parseFloat(betAmount) * 1.5).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* Buy Button */}
              <button
                disabled={!betAmount}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                  betAmount
                    ? selectedOutcome === "yes"
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-500/30"
                      : "bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white shadow-lg shadow-rose-500/30"
                    : "dark:bg-slate-700/50 text-slate-500 cursor-not-allowed"
                }`}>
                Buy {selectedOutcome === "yes" ? "Yes" : "No"}
              </button>

              {/* Order Book */}
              <div className="mt-6 pt-6 border-t border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">Order Book</h3>

                {/* Asks */}
                <div className="mb-4">
                  <div className="text-xs text-slate-400 mb-2 flex justify-between px-2">
                    <span>Price</span>
                    <span>Shares</span>
                  </div>
                  {orderBook.asks.reverse().map((ask, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center px-2 py-1 text-sm hover:bg-rose-500/10 rounded cursor-pointer transition-all">
                      <span className="text-rose-400 font-medium">
                        ${ask.price.toFixed(2)}
                      </span>
                      <span className="text-slate-400">{ask.shares}</span>
                    </div>
                  ))}
                </div>

                {/* Spread */}
                <div className="py-2 text-center text-xs text-slate-500 border-y border-slate-700/50 mb-4">
                  Spread: $0.01
                </div>

                {/* Bids */}
                <div>
                  {orderBook.bids.map((bid, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center px-2 py-1 text-sm hover:bg-emerald-500/10 rounded cursor-pointer transition-all">
                      <span className="text-emerald-400 font-medium">
                        ${bid.price.toFixed(2)}
                      </span>
                      <span className="text-slate-400">{bid.shares}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
