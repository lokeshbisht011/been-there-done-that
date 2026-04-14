"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "@/lib/motion";

export default function FinalCTASection() {
  return (
    <section className="relative overflow-hidden border-t border-stone-200/80">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e4c6e]/90 via-[#0e4c6e]/85 to-[#0e4c6e]/90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0L60 30L30 60L0 30z\' fill=\'%23ffffff\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')] opacity-60" />
      </div>

      <div className="container relative px-4 py-24 sm:py-32">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Start Your Adventure List
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Track the places you&apos;ve been and the things you&apos;ve done.
          </p>
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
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
