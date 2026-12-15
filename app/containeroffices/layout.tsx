import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Container Offices | Texo Prefab",
  description:
    "Explore configurable container offices for project sites and businesses, with tailored layouts, fit-outs, and delivery planning from Texo Prefab.",
};

export default function PrefabOfficesLayout({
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
