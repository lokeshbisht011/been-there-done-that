"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

export default function WhyDifferent() {
  return (
    <section className="container">
      <motion.div
        className="mx-auto max-w-5xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        {/* Heading */}
        <motion.div variants={fadeUp} className="mb-14 max-w-2xl">
          <h2>Why this is different</h2>
          <p className="mt-2 text-muted-foreground">
            Most platforms optimize for attention. This one documents reality.
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="grid gap-10 md:grid-cols-2">
          {/* Left: Typical Platforms */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 text-lg font-semibold text-muted-foreground">
              Typical platforms
            </h3>

            <ul className="space-y-4">
              {[
                "Optimized for likes and followers",
                "Short-lived posts",
                "Highlights without context",
                "Hard to compare real journeys",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 text-muted-foreground/60" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Your Product */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 text-lg font-semibold">
              This platform
            </h3>

            <ul className="space-y-4">
              {[
                "Structured life & travel record",
                "Timelines instead of feeds",
                "Progress you can look back on",
                "Profiles built on real experiences",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          variants={fadeUp}
          className="mx-auto mt-16 h-px w-32 bg-brand/30"
        />
      </motion.div>
    </section>
  );
}
