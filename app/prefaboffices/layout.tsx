
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prefab Site Offices | Texo Prefab",
  description:
    "Explore customizable prefabricated site and sales offices from Texo Prefab, designed for project teams with layouts and fit-outs tailored to your needs.",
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
