"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { fadeUp, stagger } from "@/lib/motion";

const STORIES = [
  {
    title: "100 Things I Did Before 30",
    subtitle: "Visited 22 Countries",
    author: "Alex",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "My Backpacking Journey",
    subtitle: "6 months across Asia",
    author: "Sam",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Food Adventures in Europe",
    subtitle: "47 cities, 200+ dishes",
    author: "Jordan",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
  },
];

export default function CommunityStories() {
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
          Adventure Stories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-xl text-center text-stone-600"
        >
          Real journeys from people building their life adventure list.
        </motion.p>

        <motion.div
          className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {STORIES.map((story) => (
            <motion.a
              key={story.title}
              href="/signin"
              variants={fadeUp}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-xl"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white drop-shadow">{story.title}</h3>
                  <p className="text-sm text-white/90">{story.subtitle}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-stone-500">by {story.author}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
