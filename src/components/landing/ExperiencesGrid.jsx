"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { fadeUp, stagger } from "@/lib/motion";

const EXPERIENCES = [
  { title: "Skydiving in Dubai", meta: "12k people have done this", image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=600&q=80", tall: true },
  { title: "See the Northern Lights", meta: "8k people have done this", image: "https://images.unsplash.com/photo-1579033461380-adb47c3eb938?auto=format&fit=crop&w=600&q=80", tall: false },
  { title: "Walk the Great Wall", meta: "45k people have done this", image: "https://images.unsplash.com/photo-1508807526341-4c7c0e1e3e0a?auto=format&fit=crop&w=600&q=80", tall: false },
  { title: "Visit the Taj Mahal", meta: "62k people have done this", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80", tall: true },
  { title: "Paragliding in the Alps", meta: "5k people have done this", image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=600&q=80", tall: false },
  { title: "Safari in Africa", meta: "18k people have done this", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80", tall: true },
];

export default function ExperiencesGrid() {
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
          Experiences People Track
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-xl text-center text-stone-600"
        >
          Join others who are building their life adventure list.
        </motion.p>

        <motion.div
          className="mx-auto mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3"
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {EXPERIENCES.map((item) => (
            <motion.a
              key={item.title}
              href="/signin"
              variants={fadeUp}
              className="group mb-4 block break-inside-avoid overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className={`relative ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white drop-shadow">{item.title}</h3>
                  <p className="text-sm text-white/80">{item.meta}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
