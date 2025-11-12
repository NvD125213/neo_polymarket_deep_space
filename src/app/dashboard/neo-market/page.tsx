"use client";

import React, { useState } from "react";
import PolymarketCard from "../../../../components/CardNeo";
import { Clock, DollarSign, Filter, Search, TrendingUp, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { markets } from "../../../../mocks/market";

export default function NeoMarketPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSort, setSelectedSort] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    "All",
    "Politics",
    "Crypto",
    "Sports",
    "Business",
    "Science",
    "Entertainment",
  ];

  const sortOptions = [
    { value: "popular", label: "Most Popular", icon: TrendingUp },
    { value: "ending-soon", label: "Ending Soon", icon: Clock },
    { value: "highest-volume", label: "Highest Volume", icon: DollarSign },
  ];

  // Giả định các biến này được truyền vào hoặc được định nghĩa bằng useState/Props
  // VÍ DỤ: Định nghĩa các biến cần thiết (thay thế bằng giá trị thực tế của bạn)

  // --- Dữ liệu Thị trường (Sửa lỗi: Thêm 'question' cho id 4) ---

  // --- Logic Lọc Thị trường ---
  const filteredMarkets = markets.filter((market: any) => {
    // Đảm bảo market.question tồn tại trước khi gọi toLowerCase()
    const questionText = market.question || "";

    const matchesSearch = questionText
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || market.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Explore Markets
          </h1>
          <p className="text-slate-400">
            Bet on your beliefs across thousands of markets
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search markets..."
              className="w-full pl-12 pr-4 py-4 bg-slate-900/70 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex items-center justify-between mb-6 gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                    : "bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700/50"
                }`}>
                {category}
              </button>
            ))}
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-300 hover:bg-slate-800 transition-all whitespace-nowrap">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
          </button>
        </div>

        {/* Advanced Filters Panel */}
        {showFilters && (
          <div className="mb-6 p-6 bg-slate-900/70 border border-slate-700/50 rounded-xl">
            <h3 className="text-white font-semibold mb-4">Sort By</h3>
            <div className="grid grid-cols-3 gap-3">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setSelectedSort(option.value)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      selectedSort === option.value
                        ? "bg-blue-500/20 text-blue-400 border border-blue-500/50"
                        : "bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700/50"
                    }`}>
                    <Icon className="w-4 h-4" />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-4 text-slate-400 text-sm">
          Showing {filteredMarkets.length}{" "}
          {filteredMarkets.length === 1 ? "market" : "markets"}
        </div>

        {/* Markets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMarkets.length > 0 ? (
            filteredMarkets.map((market) => (
              <PolymarketCard key={market.id} market={market} />
            ))
          ) : (
            <div className="col-span-3 text-center py-20">
              <div className="text-slate-400 text-lg mb-2">
                No markets found
              </div>
              <p className="text-slate-500 text-sm">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
