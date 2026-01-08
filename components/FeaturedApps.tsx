"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { AppCard as AppCardType } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import Badge from "./Badge";

type FeaturedAppsProps = {
  apps: AppCardType[];
};

export default function FeaturedApps({ apps }: FeaturedAppsProps) {
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({});
  
  const featuredApps = apps.filter((app) =>
    app.badges?.includes("FEATURED")
  );

  return (
    <div className="mt-8 px-4 md:px-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl lowercase font-semibold">
          featured apps
        </h2>
      </div>

      {/* Horizontal Scroll */}
      <div
        className="flex gap-5 overflow-x-auto scrollbar-hide pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {featuredApps.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ y: -2 }}
            className="flex-shrink-0 w-72 md:w-80 bg-[#08080c] border border-[#0d0d14] rounded-lg p-4 md:p-6 hover:border-[#020486] hover:shadow-[0_0_20px_rgba(2,4,134,0.3)] transition-all duration-200 cursor-pointer group mx-2"
          >
            {/* Logo and Badge */}
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 rounded-lg flex items-center justify-center overflow-hidden border border-[#0d0d14] group-hover:border-[#020486] transition-colors bg-[#0d0d14]">
                {!logoErrors[app.id] ? (
                  <Image
                    src="/logo.svg"
                    alt={app.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain p-2"
                    onError={() => setLogoErrors(prev => ({ ...prev, [app.id]: true }))}
                    unoptimized
                  />
                ) : (
                  <span className="text-white font-bold text-xl uppercase" style={{ fontFamily: "var(--font-mono)" }}>
                    {app.name.substring(0, 2)}
                  </span>
                )}
              </div>
              <Badge type="FEATURED" />
            </div>

            {/* App Name */}
            <h3 className="text-white font-bold text-xl mb-2 lowercase group-hover:text-[#4a4eff] transition-colors">
              {app.name}
            </h3>

            {/* Description */}
            <p className="text-[#a0a0a0] text-sm mb-6 line-clamp-2 lowercase">
              {app.description}
            </p>

            {/* Divider */}
            <div className="border-t border-[#0d0d14] my-4" />

            {/* Token Info */}
            <div className="flex items-center justify-between">
              <span
                className="bg-[#020486] text-white px-3 py-1.5 rounded text-sm font-mono font-semibold lowercase group-hover:bg-[#0305a0] transition-colors"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                ${app.token.symbol}
              </span>
              <div className="text-right">
                <div className="text-[#a0a0a0] text-xs lowercase mb-1">
                  treasury:
                </div>
                <div className="text-white font-semibold">
                  {formatCurrency(app.token.mcap)}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
