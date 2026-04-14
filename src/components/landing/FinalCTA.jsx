"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { scaleFade } from "@/lib/motion";

export default function FinalCTA() {
  return (
    <section className="container">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        variants={scaleFade}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border bg-background px-6 py-16 text-center md:px-12"
      >
        {/* Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          You’ve already lived the stories.
        </h2>

        <p className="mt-4 text-lg text-muted-foreground">
          Start collecting your places, experiences, and milestones in one
          profile.
        </p>

        <div className="mt-8 flex justify-center">
          <Button size="lg" className="gap-2 bg-brand hover:bg-brand/90">
            Create your profile
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Free to start · Takes less than a minute
        </p>
      </motion.div>
    </section>
  );
}
