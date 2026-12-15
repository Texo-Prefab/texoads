"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CountUp from "react-countup";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

const containerHomes = [
  {
    id: 1,
    image: "/products/Container-homes.jpg",
  },
  {
    id: 2,
    image: "/products/Farmhouses.jpg",
  },
  {
    id: 3,
    image: "/products/portfolio-5.jpeg",
  },
//   {
//     id: 4,
//     image: "/products/container-4.png",
//   },
//   {
//     id: 5,
//     image: "/products/container-5.png",
//   },
];

type ContainerHome = (typeof containerHomes)[number];

function ContainerHomeCard({
  home,
  style,
  delay,
  onQuoteClick,
}: {
  home: ContainerHome;
  style?: MotionStyle;
  delay: number;
  onQuoteClick: () => void;
}) {
  return (
    <motion.article
      style={style}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.9, delay: delay * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white p-3 shadow-xl transition-[border-color,box-shadow] duration-500 hover:border-[#886c46]/40 hover:shadow-2xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100">
        <Image
          src={home.image}
          alt="Container home"
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="px-3 pb-3 pt-5">
        <button
          type="button"
          onClick={onQuoteClick}
          className={`${inter.className} flex w-full items-center justify-center gap-2 rounded-xl border border-black/80 bg-white px-5 py-3 text-sm font-semibold text-black transition-all duration-300 hover:border-[#886c46] hover:bg-[#886c46] hover:text-white`}
        >
          Get Quote
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </motion.article>
  );
}

export default function ContainerProducts({
  onQuoteClick,
}: {
  onQuoteClick: () => void;
}) {
  const { scrollYProgress } = useScroll();
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const firstRow = containerHomes.slice(0, 3);
  const secondRow = containerHomes.slice(3);

  return (
    <section className="mx-auto max-w-7xl overflow-hidden bg-linear-to-b from-white via-[#faf8f4] to-white px-6 py-18">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mb-20 text-center"
      >
        <motion.h2
          className={`${playfair.className} mb-4 bg-linear-to-r from-black via-[#886c46] to-black bg-clip-text text-4xl font-semibold text-transparent md:text-6xl`}
        >
          Container Homes
        </motion.h2>
        <p className={`${inter.className} text-zinc-600 text-lg max-w-2xl mx-auto mb-6`}>
          Discover our premium collection of architecturally designed prefab solutions, each crafted to perfection
        </p>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-block"
        >
          <p className={`${inter.className} text-center`}>
            Modern prefab products starting at{" "}
            <span className="bg-linear-to-r from-[#886c46] to-[#d7a661] bg-clip-text text-transparent font-bold text-2xl">
              <span>₹</span>
              <CountUp start={0} end={2500} decimals={0} duration={1.6} /> per sq.ft
            </span>
          </p>
        </motion.div>
      </motion.div>

      <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        {firstRow.map((home, idx) => (
          <ContainerHomeCard
            key={home.id}
            home={home}
            style={{ y: ySlow }}
            delay={idx}
            onQuoteClick={onQuoteClick}
          />
        ))}
      </div>

      <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:px-24">
        {secondRow.map((home, idx) => (
          <ContainerHomeCard
            key={home.id}
            home={home}
            style={{ y: yFast }}
            delay={idx + 3}
            onQuoteClick={onQuoteClick}
          />
        ))}
      </div>

    </section>
  );
}
