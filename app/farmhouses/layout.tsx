
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prefab Farmhouses | Texo Prefab",
  description:
    "Explore custom prefab farmhouses from Texo Prefab, with designs and finishes tailored to your land, lifestyle, and project requirements.",
};

export default function FarmhousesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
