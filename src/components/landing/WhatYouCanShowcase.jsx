"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Map, Mountain, Calendar, Users } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

const items = [
  {
    title: "Places you’ve been",
    desc: "Countries, cities, and hidden gems you’ve personally visited.",
    icon: Map,
  },
  {
    title: "Things you’ve done",
    desc: "Treks, dives, races, climbs, and meaningful experiences.",
    icon: Mountain,
  },
  {
    title: "Your journey",
    desc: "See how your travels and adventures evolve over time.",
    icon: Calendar,
  },
  {
    title: "People like you",
    desc: "Find and connect with people who’ve done what you want to do.",
    icon: Users,
  },
];

export default function WhatYouCanShowcase() {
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
        <motion.div variants={fadeUp} className="mb-12 max-w-2xl">
          <h2>What you can showcase</h2>
          <p className="mt-2 text-muted-foreground">
            Your profile is a living record of experiences — not posts, not
            highlights.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <Card className="group transition-all hover:-translate-y-1 hover:shadow-md">
                <CardHeader className="flex flex-row items-center gap-4">
                  {/* Icon */}
                  <div className="rounded-lg bg-brand/10 p-3 transition-colors group-hover:bg-brand/20">
                    <item.icon className="h-5 w-5 text-brand" />
                  </div>

                  <h3>{item.title}</h3>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
