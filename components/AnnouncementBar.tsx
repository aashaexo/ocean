"use client";

import { Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#000000] border-y border-[#0d0d14] py-3 px-8 flex items-center justify-center">
      <div className="flex items-center gap-2 text-white text-sm">
        <Sparkles size={14} className="text-[#4a4eff]" />
        <span className="lowercase">
          permissionless app tokenization is live — launch yours today
        </span>
      </div>
    </div>
  );
}
