"use client";

import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

export default function DoneStep() {
  const { data } = useSession();
  const username = data?.user?.username;

  return (
    <>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-8 rounded-2xl border bg-card p-8 text-center shadow-sm"
      >
        {/* Celebration icon */}
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-2xl">
          🎉
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          You’re live
        </h1>

        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          Your journey page is ready. Start documenting places you’ve been and
          experiences that matter to you.
        </p>

        {/* Primary CTA */}
        <div className="mt-8 space-y-3">
          <Button
            asChild
            size="lg"
            className="w-full bg-brand hover:bg-brand/90"
          >
            <Link href={`/${username}`}>
              View your profile
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          {/* Secondary CTA */}
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full"
          >
            <Link href="/places/new">
              <Plus className="mr-2 h-4 w-4" />
              Add your next place
            </Link>
          </Button>
        </div>

        {/* Subtle reassurance */}
        <p className="mt-6 text-xs text-muted-foreground">
          You can edit your profile and add more places anytime.
        </p>
      </motion.div>
    </>
  );
}
