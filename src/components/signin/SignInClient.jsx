"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function SignInClient() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        {/* Brand */}
        <div className="mb-6 text-center">
          <p className="text-sm text-muted-foreground">Welcome to</p>
          <h1 className="text-2xl font-semibold mt-1">
            BeenThereDoneThat
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create your living profile of places and experiences.
          </p>
        </div>

        {/* CTA */}
        <Button
          size="lg"
          className="w-full bg-brand hover:bg-brand/90"
          onClick={() => signIn("google")}
        >
          Continue with Google
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        {/* Trust / clarity */}
        <p className="mt-4 text-center text-xs text-muted-foreground">
          We’ll never post without your permission.
          <br />
          No spam. No ads. Ever.
        </p>
      </div>
    </div>
  );
}
