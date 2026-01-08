"use client";

import { AppCard as AppCardType } from "@/lib/mock-data";
import AppCard from "./AppCard";

type AppGridProps = {
  apps: AppCardType[];
};

export default function AppGrid({ apps }: AppGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-4 md:px-10 py-10">
      {apps.map((app, index) => (
        <AppCard key={app.id} app={app} index={index} />
      ))}
    </div>
  );
}
