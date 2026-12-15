"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Playfair_Display, Inter } from "next/font/google";
import { useEffect } from "react";

const playfair = Playfair_Display({ subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

export default function ThankYouContainerOfficesPage() {
  useEffect(() => {
    const trackingWindow = window as Window & { dataLayer?: unknown[] };
    trackingWindow.dataLayer = trackingWindow.dataLayer || [];
    trackingWindow.dataLayer.push({
      event: "form_submission_success_containeroffice",
    });
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="Thank you"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-center"
        >
          <h1 className={`${playfair.className} mb-6 text-4xl text-white md:text-6xl`}>
            Thank you for reaching out
          </h1>
          <p className={`${inter.className} mb-10 text-lg leading-relaxed text-white/90 md:text-xl`}>
            Your container office enquiry has been successfully received.
            <br />
            Our team will connect with you shortly to understand your requirements and guide you further.
          </p>
          <p className="mb-12 text-sm italic text-white/70">
            We usually respond within <span className="font-semibold">15 minutes</span>
            <br className="hidden md:block" />
            (Mon–Sat · 10 AM – 7 PM IST)
          </p>

          <div className="flex flex-col justify-center gap-5 sm:flex-row">
            <Link
              href="https://wa.me/919000800665"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[#d7a661] px-8 py-4 text-sm font-medium text-black transition hover:bg-[#e6bb78]"
            >
              Chat with us on WhatsApp
            </Link>
            <Link
              href="https://texoprefab.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-8 py-4 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Browse other solutions <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
