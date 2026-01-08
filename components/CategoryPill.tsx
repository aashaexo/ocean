"use client";

type CategoryPillProps = {
  label: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
};

export default function CategoryPill({
  label,
  icon,
  isActive,
  onClick,
}: CategoryPillProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative text-sm transition-all duration-200 px-1 py-1
        ${isActive ? "text-white font-medium" : "text-[#606060]"}
        hover:text-white
      `}
    >
      {icon} {label}
      {isActive && (
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#020486] -mb-1" />
      )}
    </button>
  );
}
