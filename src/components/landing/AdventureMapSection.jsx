"use client";

import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const LandingMap = dynamic(() => import("./LandingMap"), { ssr: false });

const BULLETS = [
  "Track countries you've visited",
  "Save experiences you've completed",
  "Build your life adventure list",
];

export default function AdventureMapSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="border-t border-stone-200/80 bg-white py-20 sm:py-28">
      <div className="container px-4">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Your Personal Adventure Map
            </h2>
            <p className="text-lg text-stone-600">
              One place to collect every place you&apos;ve been and every experience
              you&apos;ve lived. Your map grows with you.
            </p>
            <ul className="space-y-3">
              {BULLETS.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-stone-700"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-500/15 text-teal-600">
                    <Check className="h-4 w-4" />
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Link href="/signin">
                <Button
                  size="lg"
                  className="bg-[#0e4c6e] text-white hover:bg-[#0d4261]"
                >
                  Build Your Map
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100/50 shadow-[0_8px_30px_rgba(0,0,0,0.08)] ring-1 ring-stone-200/50"
          >
            <div className="relative h-[320px] w-full sm:h-[420px]">
              <LandingMap />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
