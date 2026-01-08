"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Waves, X, Link as LinkIcon } from "lucide-react";
import Image from "next/image";
import { AppCard as AppCardType } from "@/lib/mock-data";
import { formatNumber, formatChange, formatCurrency } from "@/lib/utils";
import Badge from "./Badge";

type AppCardProps = {
  app: AppCardType;
  index?: number;
};

export default function AppCard({ app, index = 0 }: AppCardProps) {
  const [logoError, setLogoError] = useState(false);
  const isPositive = app.token.mcapChange >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ 
        duration: 0.2,
        delay: index * 0.05 
      }}
      className="bg-[#08080c] border border-[#0d0d14] rounded-lg p-4 md:p-5 hover:border-[#020486] hover:shadow-[0_0_20px_rgba(2,4,134,0.3)] transition-all duration-200 cursor-pointer group mx-2"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden border border-[#0d0d14] group-hover:border-[#020486] transition-colors bg-[#0d0d14]">
          {!logoError ? (
            <Image
              src="/logo.svg"
              alt={app.name}
              width={48}
              height={48}
              className="w-full h-full object-contain p-1.5"
              onError={() => setLogoError(true)}
              unoptimized
            />
          ) : (
            <span className="text-white font-bold text-lg uppercase" style={{ fontFamily: "var(--font-mono)" }}>
              {app.name.substring(0, 2)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {app.badges?.map((badge) => (
            <Badge key={badge} type={badge as "NEW" | "FEATURED" | "IPO"} />
          ))}
          <span className="text-[10px] uppercase bg-[#020486] text-white px-2 py-1 rounded">
            {app.category}
          </span>
        </div>
      </div>

      {/* App Name */}
      <h3 className="text-white font-bold text-lg mb-1 lowercase group-hover:text-[#4a4eff] transition-colors">
        {app.name}
      </h3>

      {/* Description */}
      <p className="text-[#a0a0a0] text-sm mb-4 line-clamp-2 lowercase">
        {app.description}
      </p>

      {/* Divider */}
      <div className="border-t border-[#0d0d14] my-4" />

      {/* Builder */}
      <div className="text-[#a0a0a0] text-xs mb-4 lowercase">
        {app.builder}
      </div>

      {/* Engagement Stats */}
      <div className="flex items-center gap-4 text-[#a0a0a0] text-xs mb-4">
        <div className="flex items-center gap-1 hover:text-[#4a4eff] transition-colors cursor-pointer">
          <Heart size={12} className="fill-transparent" />
          <span>{formatNumber(app.likes)}</span>
        </div>
        <div className="flex items-center gap-1 hover:text-[#4a4eff] transition-colors cursor-pointer">
          <Users size={12} />
          <span>{formatNumber(app.users)}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#0d0d14] my-4" />

      {/* Token Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <span
            className="bg-[#020486] text-white px-2 py-1 rounded text-xs font-mono font-semibold lowercase group-hover:bg-[#0305a0] transition-colors"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ${app.token.symbol}
          </span>
          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-[#a0a0a0] lowercase">mcap: </span>
              <span className="text-white">{formatCurrency(app.token.mcap)}</span>
            </div>
            <div>
              <span className="text-[#a0a0a0] lowercase">vol: </span>
              <span className="text-white">{formatCurrency(app.token.volume)}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <span
            className={`text-sm font-mono ${
              isPositive ? "text-[#00ff88]" : "text-[#ff3333]"
            }`}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {formatChange(app.token.mcapChange)}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#0d0d14] my-4" />

      {/* Social Links */}
      <div className="flex items-center gap-4">
        {app.socials.ocean && (
          <a
            href={app.socials.ocean}
            className="text-[#a0a0a0] hover:text-[#4a4eff] hover:scale-110 transition-all"
          >
            <Waves size={16} />
          </a>
        )}
        {app.socials.twitter && (
          <a
            href={app.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a0a0a0] hover:text-[#4a4eff] hover:scale-110 transition-all"
          >
            <X size={16} />
          </a>
        )}
        {app.socials.website && (
          <a
            href={app.socials.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#a0a0a0] hover:text-[#4a4eff] hover:scale-110 transition-all"
          >
            <LinkIcon size={16} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
