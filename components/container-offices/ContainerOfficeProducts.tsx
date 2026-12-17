"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "600"] });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"] });

const PRODUCTS = [
  {
    name: "Portable Container Office",
    description: "A practical, self-contained workspace for project sites and temporary operations.",
    image: "/products/PortableContainerOffices-2.jpg",
    detail: "Portable workspace",
  },
  {
    name: "Container Site Office",
    description: "A durable work base with a layout and fit-out planned around your site team.",
    image: "/products/container-office/product-2.png",
    detail: "Project-ready layout",
  },
  {
    name: "Modular Office Setup",
    description: "Connect office modules to create a workspace that can grow with your requirements.",
    image: "/products/offices/container-3-1.jpg",
    detail: "Flexible configuration",
  },
];

export default function ContainerOfficeProducts({
  onQuoteClick,
}: {
  onQuoteClick: () => void;
}) {
  return (
    <section className="bg-linear-to-b from-white via-[#faf8f4] to-white px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className={`${playfair.className} bg-linear-to-r from-black via-[#886c46] to-black bg-clip-text text-4xl font-semibold text-transparent md:text-6xl`}>
            Container Office Solutions
          </h2>
          <p className={`${inter.className} mt-5 text-lg leading-relaxed text-zinc-600`}>
            Choose a compact site office or configure connected modules for a larger team. Each solution can be tailored to your project.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white p-3 shadow-lg transition hover:border-[#886c46]/40 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className={`${inter.className} absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-black shadow`}>
                  {product.detail}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className={`${playfair.className} text-2xl font-semibold text-black group-hover:text-[#886c46]`}>
                  {product.name}
                </h3>
                <p className={`${inter.className} mb-6 mt-3 flex-1 text-sm leading-relaxed text-zinc-600`}>
                  {product.description}
                </p>
                <button
                  type="button"
                  onClick={onQuoteClick}
                  className={`${inter.className} inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#886c46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6b5236]`}
                >
                  Discuss This Option
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
