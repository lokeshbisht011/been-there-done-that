"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { fadeUp, stagger } from "@/lib/motion";
import ExampleProfile from "./ExampleProfile";
import Image from "next/image";

export default function Hero() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  function handleClaim() {
    if (!username) return;

    localStorage.setItem(
      "btdt:pendingUsername",
      username.toLowerCase()
    );

    router.push("/signin");
  }

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/65 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(79,70,229,0.18)_0%,transparent_60%)]" />
      </div>

      <div className="container relative">
        {/* Subtle accent */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

        <motion.div
          className="mx-auto max-w-5xl py-20 sm:py-24 lg:py-28"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <div className="grid gap-12 sm:grid-cols-2 sm:items-center">
            {/* Left */}
            <div className="space-y-6">
              <motion.div variants={fadeUp}>
                <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-foreground/80 backdrop-blur">
                  <span className="font-medium text-foreground">BTDT</span>
                  <span className="text-muted-foreground">
                    one link for your travels
                  </span>
                </div>
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl">
                Your public{" "}
                <span className="bg-gradient-to-r from-brand to-brand/60 bg-clip-text text-transparent">
                  travel journal
                </span>
                .
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg text-muted-foreground"
              >
                Collect places, activities, photos, and stories into a beautiful,
                shareable profile — updated as you go.
              </motion.p>

              {/* Username CTA */}
              <motion.div variants={fadeUp} className="mt-4 space-y-3">
                <p className="text-sm font-medium">Claim your username</p>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center rounded-xl border bg-background/70 px-3 py-2 shadow-sm backdrop-blur focus-within:ring-2 focus-within:ring-brand">
                    <span className="mr-1 shrink-0 text-sm text-muted-foreground">
                      beentheredonethat.me/
                    </span>
                    <input
                      className="min-w-0 flex-1 bg-transparent outline-none"
                      placeholder="yourname"
                      value={username}
                      onChange={(e) =>
                        setUsername(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9_]/g, "")
                        )
                      }
                    />
                  </div>

                  <Button
                    size="lg"
                    className="bg-brand hover:bg-brand/90"
                    onClick={handleClaim}
                    disabled={!username}
                  >
                    Claim username
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Right */}
            <motion.div variants={fadeUp}>
              <div className="rounded-2xl border bg-background/60 p-2 shadow-xl backdrop-blur">
                <ExampleProfile />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
