import { Sparkles } from "lucide-react";

type BadgeProps = {
  type: "NEW" | "FEATURED" | "IPO";
};

export default function Badge({ type }: BadgeProps) {
  if (type === "NEW") {
    return (
      <span className="bg-[#020486] text-white text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded">
        new
      </span>
    );
  }

  if (type === "FEATURED") {
    return (
      <span className="border border-[#020486] text-[#4a4eff] text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded flex items-center gap-1">
        <Sparkles size={10} />
        featured
      </span>
    );
  }

  if (type === "IPO") {
    return (
      <span className="bg-[#00ff88] text-black text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded">
        ipo
      </span>
    );
  }

  return null;
}
