"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { slugify } from "../helpers/handleSlug";

interface PolymarketCardProps {
  market: {
    category: string;
    question: string;
    image?: string;
    participants: number;
    ends: string;
    volume: string;
    options: {
      id: string;
      label: string;
      probability: number;
      change: string;
      trend: string;
      color: string;
    }[];
  };
}

export default function PolymarketCard({ market }: PolymarketCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState("");

  const handleBet = () => {
    if (selectedOption && betAmount) {
      alert(
        `Placed $${betAmount} on ${selectedOption === "yes" ? "Yes" : "No"}`
      );
      setBetAmount("");
      setSelectedOption(null);
    }
  };

  // 2. Định nghĩa các biến thể (variants) cho animation
  const cardVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const optionVariants = {
    initial: { scale: 1, opacity: 1 },
    hover: { scale: 1.02, transition: { duration: 0.2 } },
    tap: { scale: 0.98 },
  };

  const betInputVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      padding: 0,
      transition: { duration: 0.3 },
    },
    visible: {
      opacity: 1,
      height: "auto",
      padding: "1.5rem",
      transition: { duration: 0.3 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.1 } },
  };

  return (
    <div className="w-full max-w-2xl">
      {/* 3. Sử dụng motion.div cho card chính */}
      <motion.div
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)" }}
        transition={{ type: "tween", stiffness: 300 }}
        className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden dark:bg-slate-800/50 dark:backdrop-blur-xl dark:border-slate-700/50 dark:shadow-2xl">
        {/* Header (Không đổi) */}
        <div className="p-6 border-b border-gray-200 dark:border-slate-700/50">
          <div className="flex items-start justify-between mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium dark:bg-blue-500/20 dark:text-blue-400">
              {market.category}
            </span>
            <ExternalLink className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer dark:text-slate-400 dark:hover:text-slate-300" />
          </div>

          <div className="flex items-center gap-3 space-y-1 mb-6">
            <Image
              className="flex-shrink-0 mt-1"
              alt=""
              src={market.image || "/logo/logods.png"}
              width={48}
              height={48}
            />
            <motion.div
              variants={titleVariants} // (Giả định titleVariants đã được khai báo)
              initial="hidden"
              animate="visible"
              className="flex-1">
              <Link
                href={`/dashboard/neo-market/${slugify(market.question)}`}
                // THÊM: hover:underline và transition
                className="flex-1 transition duration-200 hover:underline hover:text-blue-600 dark:hover:text-blue-400">
                <h2 className="text-sm font-bold text-gray-800 flex leading-tight dark:text-white">
                  {market.question}
                </h2>
              </Link>
            </motion.div>
          </div>
          {/* Stats (Không đổi) */}
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{market.participants}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{market.ends}</span>
            </div>
            <div className="font-semibold text-gray-600 dark:text-slate-300">
              Vol: {market.volume}
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="p-2 space-y-3">
          {(market.options || []).map((option) => (
            // 4. Sử dụng motion.button cho các tùy chọn
            <motion.button
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              variants={optionVariants}
              whileHover="hover"
              whileTap="tap"
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                selectedOption === option.id
                  ? `border-${option.color}-500 bg-${option.color}-500/10`
                  : "border-gray-200 bg-white hover:border-gray-300 dark:border-slate-700 dark:bg-slate-800/30 dark:hover:border-slate-600"
              }`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-bold ${
                      selectedOption === option.id
                        ? `text-${option.color}-600 dark:text-${option.color}-400`
                        : "text-gray-800 dark:text-white"
                    }`}>
                    {option.label}
                  </span>
                  <div
                    className={`flex items-center gap-1 text-xs ${
                      option.trend === "up"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}>
                    {option.trend === "up" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{option.change}</span>
                  </div>
                </div>
                <div className="text-right">
                  <motion.div
                    key={option.probability} // Key change để kích hoạt animation khi probability thay đổi (nếu có)
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`text-sm font-bold ${
                      selectedOption === option.id
                        ? `text-${option.color}-600 dark:text-${option.color}-400`
                        : "text-gray-800 dark:text-white"
                    }`}>
                    {option.probability}%
                  </motion.div>
                </div>
              </div>

              {/* Progress bar (Không đổi) */}
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden dark:bg-slate-700/30">
                <div
                  className={`h-full bg-gradient-to-r ${
                    option.color === "emerald"
                      ? "from-emerald-600 to-emerald-500 dark:from-emerald-500 dark:to-emerald-400"
                      : "from-rose-600 to-rose-500 dark:from-rose-500 dark:to-rose-400"
                  } transition-all duration-500`}
                  style={{ width: `${option.probability}%` }}
                />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bet Input */}
        {/* 5. Sử dụng AnimatePresence và motion.div cho Bet Input */}
        <AnimatePresence>
          {selectedOption && (
            <motion.div
              key="bet-input"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={betInputVariants}
              className="border-t border-gray-200 bg-gray-50 dark:border-slate-700/50 dark:bg-slate-800/30 overflow-hidden" // Loại bỏ p-6, p-6 được thêm lại qua variants
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 dark:text-slate-300">
                    Bet Amount (USD)
                  </label>
                  <input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-900/50 dark:border-slate-700 dark:text-white dark:placeholder-slate-500"
                  />
                </div>

                {betAmount && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between text-sm p-3 bg-gray-100 rounded-lg dark:bg-slate-900/50">
                    <span className="text-gray-500 dark:text-slate-400">
                      Potential return:
                    </span>
                    <span className="text-emerald-600 font-bold dark:text-emerald-400">
                      $
                      {(
                        parseFloat(betAmount) *
                        (selectedOption === "yes" ? 1.49 : 3.03)
                      ).toFixed(2)}
                    </span>
                  </motion.div>
                )}

                <motion.button
                  onClick={handleBet}
                  disabled={!betAmount}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    betAmount
                      ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-md shadow-blue-500/50"
                      : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-slate-700/50 dark:text-slate-500"
                  }`}>
                  Place Bet
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Info text */}
    </div>
  );
}
