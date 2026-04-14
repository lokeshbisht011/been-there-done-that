"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Brand */}
          <div className="max-w-sm">
            <p className="text-base font-semibold tracking-tight">
              Been<span className="text-brand">There</span>
              <span className="text-muted-foreground">DoneThat</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              A living profile of the places you’ve been and the things you’ve
              done.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {[
              { label: "About", href: "/about" },
              { label: "Privacy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  text-muted-foreground
                  transition-colors
                  hover:text-brand
                "
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </motion.div>

        {/* Bottom line */}
        <div className="border-t py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BeenThereDoneThat. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
