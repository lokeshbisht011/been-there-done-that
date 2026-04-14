"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/lib/motion";

const FEED_ITEMS = [
  "Visited Taj Mahal",
  "Saw Northern Lights",
  "Tried Sushi in Tokyo",
  "Hiked Everest Base Camp",
  "Swam with Turtles in Bali",
  "Ate Street Food in Bangkok",
];

export default function RecentAdventures() {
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
          Recent Adventures
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-xl text-center text-stone-600"
        >
          Things people are marking done right now.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-14 max-w-2xl"
        >
          <div className="rounded-2xl border border-stone-200/80 bg-stone-50/50 shadow-sm">
            <ul className="divide-y divide-stone-200/80">
              {FEED_ITEMS.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-3 px-5 py-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-500/15 text-teal-600">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-stone-800">{item}</span>
                </motion.li>
              ))}
            </ul>
            <div className="border-t border-stone-200/80 p-4">
              <Link href="/signin" className="block">
                <Button variant="outline" className="w-full sm:w-auto">
                  See more adventures
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
