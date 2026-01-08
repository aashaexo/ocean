"use client";

import { Search } from "lucide-react";
import SortDropdown from "./SortDropdown";
import CategoryPill from "./CategoryPill";
import { categories } from "@/lib/mock-data";

type FilterBarProps = {
  activeTab: "projects" | "apps";
  onTabChange: (tab: "projects" | "apps") => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSort: string;
  onSortChange: (sort: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
};

export default function FilterBar({
  activeTab,
  onTabChange,
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange,
  searchQuery,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="mt-10 px-4 md:px-10">
      {/* Tabs and Search */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-6">
          <button
            onClick={() => onTabChange("projects")}
            className={`text-sm lowercase transition-all ${
              activeTab === "projects"
                ? "text-white border-b-2 border-[#020486] pb-1 font-semibold"
                : "text-[#a0a0a0] hover:text-white"
            }`}
          >
            projects
          </button>
          <button
            onClick={() => onTabChange("apps")}
            className={`text-sm lowercase transition-all ${
              activeTab === "apps"
                ? "text-white border-b-2 border-[#020486] pb-1 font-semibold"
                : "text-[#a0a0a0] hover:text-white"
            }`}
          >
            apps
          </button>
        </div>
        <div className="relative w-full md:w-auto">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0a0a0]"
          />
          <input
            type="text"
            placeholder="search apps..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-[#08080c] border border-[#0d0d14] rounded pl-10 pr-4 py-2 text-white text-sm placeholder-[#606060] focus:outline-none focus:border-[#020486] focus:bg-[#0d0d14] transition-all lowercase w-full md:w-64"
          />
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        <SortDropdown selected={selectedSort} onSelect={onSortChange} />
        <div className="flex items-center gap-4">
          {categories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.label}
              icon={category.icon}
              isActive={selectedCategory === category.id}
              onClick={() => onCategoryChange(category.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
