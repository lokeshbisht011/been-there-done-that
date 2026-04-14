"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Building2, Compass, Utensils } from "lucide-react";
import { stagger } from "@/lib/motion";

const STATS = [
  { label: "Countries Visited", value: "127", icon: MapPin },
  { label: "Cities Explored", value: "2.4k", icon: Building2 },
  { label: "Adventures Completed", value: "18k", icon: Compass },
  { label: "Foods Tried", value: "9.1k", icon: Utensils },
];

export default function AdventureStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="border-t border-stone-200/80 bg-white py-20 sm:py-28">
      <div className="container px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
        >
          Your Life in Adventures
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-xl text-center text-stone-600"
        >
          See what the community is tracking — and start counting your own.
        </motion.p>

        <motion.div
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
            >
              <stat.icon className="h-10 w-10 text-stone-400" />
              <p className="mt-4 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-stone-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
