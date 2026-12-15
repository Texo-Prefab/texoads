
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Container Homes | Texo Prefab",
  description:
    "Discover customizable container homes from Texo Prefab, with layouts, finishes, and interiors planned around your site and living needs.",
};

export default function ContainerhomesLayout({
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
