"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/cta-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(14,76,110,0.35),transparent)]" />
      </div>

      {/* Floating map pins (decorative) */}
      <motion.div
        className="pointer-events-none absolute left-[15%] top-[25%] opacity-60"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <MapPin className="h-8 w-8 text-amber-400 drop-shadow-lg" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-[20%] top-[40%] opacity-50"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <MapPin className="h-6 w-6 text-teal-400 drop-shadow-lg" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute bottom-[30%] left-[25%] opacity-50"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <MapPin className="h-5 w-5 text-amber-300 drop-shadow-lg" />
      </motion.div>

      <div className="container relative flex min-h-[80vh] flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          className="mx-auto max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-sm font-medium uppercase tracking-widest text-amber-400/90"
          >
            Your life in places & experiences
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Track Every Place You&apos;ve Been.
            <br />
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              And Everything You&apos;ve Done.
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-lg text-white/90"
          >
            Build your personal adventure map and remember every experience.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10">
            <Link href="/signin">
              <Button
                size="lg"
                className="bg-amber-500 px-8 py-6 text-base font-semibold text-white shadow-xl hover:bg-amber-600"
              >
                Start Your Adventure
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
