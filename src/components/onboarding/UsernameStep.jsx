"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function UsernameStep({ username, setUsername, handleContinue }) {
  
  const [available, setAvailable] = useState(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) {
      setAvailable(null);
      setError(null);
      return;
    }

    let cancelled = false;

    const timeout = setTimeout(async () => {
      try {
        setChecking(true);
        setError(null);

        const res = await fetch(
          `/api/username/check?username=${username.toLowerCase()}`
        );

        const data = await res.json();

        if (!res.ok) {
          if (data?.message === "USERNAME_TOO_SHORT") {
            setAvailable(false);
            setError("Username must be at least 3 characters long.");
            return;
          }

          if (data?.message === "USERNAME_REQUIRED") {
            setAvailable(null);
            setError(null);
            return;
          }

          throw new Error(data?.message || "UNKNOWN_ERROR");
        }

        if (!cancelled) {
          setAvailable(data.available);

          if (data.message === "USERNAME_TAKEN") {
            setError("This username is already taken.");
          } else if (data.message === "USERNAME_AVAILABLE") {
            setError(null);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setAvailable(null);
          setError("Something went wrong. Please try again.");
        }
      } finally {
        if (!cancelled) setChecking(false);
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [username]);

  const showSuccess = !checking && !error && available === true;
  const showTaken = !checking && !error && available === false;

  return (
    <div className="md:mx-auto md:max-w-xl max-w-sm mx-10">
      {/* 🌟 Glass card */}
      <div className="rounded-3xl border bg-background/70 backdrop-blur-xl p-8 md:p-10 shadow-xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Welcome to{" "}
            <span className="">
              Been<span className="text-brand">There</span>
              <span className="text-muted-foreground">DoneThat</span>
            </span>
          </h1>

          <p className="mt-3 text-sm text-muted-foreground md:text-base">
            Claim your unique travel identity. This will be your public profile
            url.
          </p>
        </div>

        {/* Input */}
        <div className="mt-8 space-y-3">
          <label className="text-sm font-medium">Your profile URL</label>

          {/* Premium input */}
          <div className="flex items-center rounded-xl border bg-background px-4 py-3 focus-within:ring-2 focus-within:ring-brand/40 transition">
            <span className="text-muted-foreground mr-1 text-sm">
              beentheredonethat.me/
            </span>

            <input
                className="flex-1 bg-transparent text-sm outline-none border-none ring-0 focus:outline-none focus:ring-0 focus:border-none"
              placeholder="yourname"
              value={username}
              onChange={(e) =>
                setUsername(
                  e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")
                )
              }
            />
          </div>

          {/* Status row */}
          <div className="min-h-[24px] flex items-center gap-2 text-sm">
            {error && (
              <>
                <XCircle className="h-4 w-4 text-red-500" />
                <span className="text-red-500">{error}</span>
              </>
            )}

            {checking && !error && (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="text-muted-foreground">
                  Checking availability…
                </span>
              </>
            )}

            {showTaken && (
              <>
                <XCircle className="h-4 w-4 text-red-500" />
                <span className="text-red-500">
                  That username is already taken
                </span>
              </>
            )}

            {showSuccess && (
              <>
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-green-600 font-medium">
                  Nice! Username is available
                </span>
              </>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <Button
            className="w-full bg-brand hover:bg-brand/90 h-12 text-base font-semibold"
            size="lg"
            disabled={!available}
            onClick={handleContinue}
          >
            {"Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
