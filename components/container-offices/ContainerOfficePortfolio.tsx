"use client";

import Image from "next/image";
import { MapPin, Maximize, Clock } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

const PORTFOLIO = [
  {
    image: "/products/offices/containeroffice.jpg",
    name: "Project 01",
    state: "Sample Location",
    type: "Container Office",
    area: "960 sq.ft",
    days: "30 days",
  },
  {
    image: "/products/PortableContainerOffices-2.jpg",
    name: "Project 02",
    state: "Sample Location",
    type: "Portable Container Office",
    area: "480 sq.ft",
    days: "21 days",
  },
  {
    image: "/products/offices/container-3.jpg",
    name: "Project 03",
    state: "Sample Location",
    type: "Modular Container Office",
    area: "1,440 sq.ft",
    days: "35 days",
  },
  {
    image: "/products/offices/container-3-1.jpg",
    name: "Project 04",
    state: "Sample Location",
    type: "Container Office",
    area: "960 sq.ft",
    days: "28 days",
  },
  {
    image: "/products/offices/container-img.jpg",
    name: "Project 05",
    state: "Sample Location",
    type: "Project Site Office",
    area: "720 sq.ft",
    days: "25 days",
  },
  {
    image: "/products/offices/siteoffice.jpg",
    name: "Project 06",
    state: "Sample Location",
    type: "Container Site Office",
    area: "1,200 sq.ft",
    days: "32 days",
  },
];

export default function ContainerOfficePortfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white px-6 py-24 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0.5, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h2
            className={`${playfair.className} mb-4 bg-linear-to-r from-black via-[#886c46] to-black bg-clip-text text-4xl font-semibold text-transparent md:text-6xl`}
          >
            Container Offices We’ve Built
          </h2>
          <p className={`${inter.className} mx-auto max-w-2xl text-lg text-zinc-600`}>
            Explore our container office projects and adaptable workspace solutions.
          </p>
        </motion.div>

        <motion.div
          style={{ y: gridY }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.18 } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {PORTFOLIO.map((item) => (
            <motion.article
              key={item.name}
              variants={{
                hidden: { opacity: 0.5, y: 60 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: "easeOut" },
                },
              }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xl transition-[border-color,box-shadow] duration-500 hover:border-[#886c46]/40 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                <Image
                  src={item.image}
                  alt={`${item.type} in ${item.state}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#886c46]" aria-hidden="true" />
                  <h3 className={`${playfair.className} text-xl font-semibold text-black`}>
                    {item.name}
                  </h3>
                  <span className={`${inter.className} text-sm text-[#886c46]`}>
                    · {item.state}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#886c46]/15 bg-[#886c46]/5 px-4 py-3">
                    <div className={`${inter.className} flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500`}>
                      <Maximize size={12} aria-hidden="true" />
                      Built-up Area
                    </div>
                    <p className={`${inter.className} mt-1 text-base font-bold text-black`}>
                      {item.area}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#886c46]/15 bg-[#886c46]/5 px-4 py-3">
                    <div className={`${inter.className} flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500`}>
                      <Clock size={12} aria-hidden="true" />
                      Completed In
                    </div>
                    <p className={`${inter.className} mt-1 text-base font-bold text-[#886c46]`}>
                      {item.days}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
