"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);

  const isAuthed = status === "authenticated";

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-semibold tracking-tight">
              Been
              <span className="text-brand">There</span>
              <span className="text-muted-foreground">DoneThat</span>
            </span>
          </Link>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 sm:flex">
            {status === "loading" && (
              <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
            )}

            {!isAuthed && status !== "loading" && (
              <>
                <Link href="/signin">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>

                <Link href="/create-profile">
                  <Button
                    size="sm"
                    className="bg-brand text-brand-foreground hover:bg-brand/90"
                  >
                    Create profile
                  </Button>
                </Link>
              </>
            )}

            {isAuthed && (
              <>
                <Link href={`/${session.username}`}>
                  <Button variant="ghost" size="sm">
                    Profile
                  </Button>
                </Link>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => signOut()}
                >
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="sm:hidden rounded-lg border p-2"
            onClick={() => setOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* 📱 Mobile dropdown */}
        {open && (
          <div className="sm:hidden pb-4">
            <div className="flex flex-col gap-2">
              {!isAuthed && (
                <>
                  <Link href="/signin" onClick={() => setOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">
                      Sign In
                    </Button>
                  </Link>

                  <Link
                    href="/create-profile"
                    onClick={() => setOpen(false)}
                  >
                    <Button className="w-full bg-brand hover:bg-brand/90">
                      Create profile
                    </Button>
                  </Link>
                </>
              )}

              {isAuthed && (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                  >
                    <Button variant="ghost" className="w-full justify-start">
                      Profile
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      signOut();
                    }}
                  >
                    Logout
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}