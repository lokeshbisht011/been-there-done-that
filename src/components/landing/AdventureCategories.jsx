"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { fadeUp, stagger } from "@/lib/motion";

const CATEGORIES = [
  { title: "Mountains", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" },
  { title: "Beaches", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" },
  { title: "Cities", image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80" },
  { title: "Food", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" },
  { title: "Landmarks", image: "https://images.unsplash.com/photo-1518639192441-8f1660bca1ad?auto=format&fit=crop&w=800&q=80" },
  { title: "Nature", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80" },
  { title: "Culture", image: "https://images.unsplash.com/photo-1523531294919-e4dcd34bc833?auto=format&fit=crop&w=800&q=80" },
];

export default function AdventureCategories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="border-t border-stone-200/80 bg-stone-50/80 py-20 sm:py-28">
      <div className="container px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
        >
          Adventures to Track
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-xl text-center text-stone-600"
        >
          From mountains to street food — capture every kind of experience.
        </motion.p>

        <motion.div
          className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {CATEGORIES.map((cat) => (
            <motion.a
              key={cat.title}
              href="/signin"
              variants={fadeUp}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute bottom-0 left-0 right-0 p-4 text-lg font-semibold text-white">
                {cat.title}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
