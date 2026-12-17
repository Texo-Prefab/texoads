"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { MapPin, Maximize, Clock, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

type PortfolioProject = {
  image: string;
  name: string;
  state: string;
  type: string;
  area: string;
  days: string;
  gallery?: string[];
};

const PORTFOLIO: PortfolioProject[] = [
  {
    image: "/products/container-office/port-1.png",
    name: "Shameerpet",
    state: "Telangana",
    type: "Container Office",
    area: "768 sq.ft",
    days: "18 days",
    gallery: [
      "/products/container-office/gallery/int-1.9.png",
      "/products/container-office/gallery/int-1.1.png",
      "/products/container-office/gallery/int-1.3.png",
      "/products/container-office/gallery/int-1.5.png",
      "/products/container-office/gallery/int-1.7.png",
      "/products/container-office/gallery/int-1.2.png",
    ],
  },
  {
    image: "/products/container-office/port-2.png",
    name: "Madhapur",
    state: "Telangana",
    type: "Portable Container Office",
    area: "800 sq.ft",
    days: "21 days",
    gallery: [
      "/products/container-office/gallery/int-2.4.png",
      "/products/container-office/gallery/int-2.2.png",
      "/products/container-office/gallery/int-2.3.png",
      "/products/container-office/gallery/int-2.6.png",
      "/products/container-office/gallery/int-2.5.png",
    ],
  },
  {
    image: "/products/container-office/port-3.1.png",
    name: "Nizamabad",
    state: "Telangana",
    type: "Modular Container Office",
    area: "1,440 sq.ft",
    days: "27 days",
    gallery: [
      "/products/container-office/gallery/int-3.1.png",
      "/products/container-office/gallery/int-3.2.png",
      "/products/container-office/gallery/int-3.7.png",
      "/products/container-office/gallery/int-3.4.png",
      "/products/container-office/gallery/int-3.5.png",
      "/products/container-office/gallery/int-3.6.png",
    ],
  },
  {
    image: "/products/container-office/port-6-6-6.png",
    name: "Yadagirigutta (Yadadri)",
    state: "Telangana",
    type: "Container Site Office",
    area: "380 sq.ft",
    days: "12 days",
  },
  {
    image: "/products/container-office/port-4.png",
    name: "Narsingi",
    state: "Telangana",
    type: "Container Office",
    area: "920 sq.ft",
    days: "23 days",
  },
  {
    image: "/products/container-office/port-5-5.png",
    name: "Vizag",
    state: "Andhra Pradesh",
    type: "Project Site Office",
    area: "480 sq.ft",
    days: "15 days",
  },
];

export default function ContainerOfficePortfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement>(null);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [activeProject]);

  return (
    <>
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

                {item.gallery && (
                  <button
                    type="button"
                    onClick={(event) => {
                      returnFocusRef.current = event.currentTarget;
                      setActiveProject(item);
                    }}
                    className="mt-auto inline-flex w-full items-center justify-center rounded-full bg-[#886c46] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#725939] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#886c46]"
                  >
                    View in detail
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      </section>

      {activeProject &&
        typeof document !== "undefined" &&
        createPortal(
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-0 backdrop-blur-sm sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-gallery-title"
              className="flex h-full w-full flex-col overflow-hidden bg-zinc-950 text-white sm:rounded-2xl"
              initial={{ y: 20, scale: 0.99 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-8 sm:py-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#c5a77d]">
                    Project Gallery
                  </p>
                  <h2
                    id="project-gallery-title"
                    className={`${playfair.className} mt-1 text-xl font-semibold sm:text-2xl`}
                  >
                    {activeProject.name}
                    <span className="ml-2 text-sm font-normal text-white/60">
                      · {activeProject.state}
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  ref={closeButtonRef}
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project gallery"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeProject.gallery?.map((image, index) => (
                    <div
                      key={image}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/5"
                    >
                      <Image
                        src={image}
                        alt={`${activeProject.name} project photo ${index + 1}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
