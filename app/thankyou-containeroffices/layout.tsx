import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You | Container Offices | Texo Prefab",
  description: "Your container office enquiry has been received.",
};

export default function ThankYouContainerOfficesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
