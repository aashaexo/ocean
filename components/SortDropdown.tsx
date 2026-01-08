"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { sortOptions } from "@/lib/mock-data";

type SortDropdownProps = {
  selected: string;
  onSelect: (id: string) => void;
};

export default function SortDropdown({
  selected,
  onSelect,
}: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedOption = sortOptions.find((opt) => opt.id === selected);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border border-[#0d0d14] bg-[#08080c] text-white rounded transition-all hover:border-[#020486] hover:bg-[#0d0d14]"
      >
        <span className="text-yellow-400">⚡</span>
        <span>{selectedOption?.label || "what's hot"}</span>
        {isOpen ? (
          <ChevronUp size={16} className="text-[#a0a0a0]" />
        ) : (
          <ChevronDown size={16} className="text-[#a0a0a0]" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-1 w-full border border-[#0d0d14] bg-[#08080c] rounded shadow-lg z-10"
          >
            {sortOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  onSelect(option.id);
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between px-4 py-2 text-left text-white hover:bg-[#0d0d14] transition-colors first:rounded-t last:rounded-b"
              >
                <span>{option.label}</span>
                {selected === option.id && (
                  <Check size={16} className="text-[#4a4eff]" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
