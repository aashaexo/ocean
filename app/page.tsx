"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import FeaturedApps from "@/components/FeaturedApps";
import FilterBar from "@/components/FilterBar";
import AppGrid from "@/components/AppGrid";
import { mockApps } from "@/lib/mock-data";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"projects" | "apps">("projects");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("hot");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter and sort apps
  const filteredApps = useMemo(() => {
    let filtered = [...mockApps];

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((app) => app.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (app) =>
          app.name.toLowerCase().includes(query) ||
          app.description.toLowerCase().includes(query) ||
          app.token.symbol.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (selectedSort) {
      case "newest":
        // Assuming newer apps have lower IDs - adjust based on your data structure
        filtered.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
      case "treasury":
        filtered.sort((a, b) => b.token.mcap - a.token.mcap);
        break;
      case "holders":
        filtered.sort((a, b) => b.users - a.users);
        break;
      case "volume":
        filtered.sort((a, b) => b.token.volume - a.token.volume);
        break;
      case "hot":
      default:
        // Sort by engagement (likes + users)
        filtered.sort(
          (a, b) => b.likes + b.users - (a.likes + a.users)
        );
        break;
    }

    return filtered;
  }, [selectedCategory, selectedSort, searchQuery]);

  return (
    <div className="min-h-screen bg-[#000000]">
      <Navbar />
      <AnnouncementBar />
      <FeaturedApps apps={mockApps} />
      <FilterBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      {filteredApps.length > 0 ? (
        <AppGrid apps={filteredApps} />
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="text-[#606060] text-lg mb-2">no apps found</div>
          <div className="text-[#606060] text-sm lowercase">
            try adjusting your filters or search query
          </div>
        </div>
      )}
    </div>
  );
}
