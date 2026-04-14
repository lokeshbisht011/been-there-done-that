"use client";

import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";

import UsernameStep from "@/components/onboarding/UsernameStep";
import ProfileStep from "@/components/onboarding/ProfileStep";
import DoneStep from "@/components/onboarding/DoneStep";

export default function OnboardingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [step, setStep] = useState(0);
  const hasFiredConfetti = useRef(false);

  useEffect(() => {
    if (status !== "authenticated") return;

    async function loadStep() {
      const res = await fetch("/api/onboarding/state");
      const data = await res.json();

      if (data.completed) {
        router.replace(`/${data.username}`);
        return;
      }

      // setStep(data.step);
    }

    loadStep();
  }, [status, router]);

  // 🎉 Confetti effect
  useEffect(() => {
    if (status !== "authenticated") return;
    if (step === null) return;
    if (hasFiredConfetti.current) return;

    hasFiredConfetti.current = true;

    const duration = 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0.5 },
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 0.5 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, [status, step]);

  async function handleSave() {
    if (!name.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/onboarding/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          bio: bio.trim(),
          username: username.toLowerCase(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Failed to save profile");
      }

      const savedUsername = data.user?.username

      router.push(`/${savedUsername}`);
    } catch (err) {
      setError(
        err.message ||
          "Something went wrong while saving your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* ✨ Content */}
      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center px-4 pt-20">
        {step === 0 && (
          <UsernameStep
            username={username}
            setUsername={setUsername}
            handleContinue={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <ProfileStep
            onNext={handleSave}
            onBack={() => setStep(0)}
            name={name}
            setName={setName}
            bio={bio}
            setBio={setBio}
            loading={loading}
            error={error}
          />
        )}
        {step === 2 && <DoneStep onBack={() => setStep(0)} />}
      </div>
    </div>
  );
}

function OnboardingSkeleton() {
  return (
    <div className="mx-auto max-w-xl py-12 animate-pulse space-y-8">
      <div className="h-2 w-full rounded bg-muted" />
      <div className="h-8 w-2/3 rounded bg-muted" />
      <div className="h-4 w-full rounded bg-muted" />
      <div className="h-4 w-5/6 rounded bg-muted" />
      <div className="space-y-4">
        <div className="h-12 rounded bg-muted" />
        <div className="h-12 rounded bg-muted" />
      </div>
      <div className="h-12 rounded bg-muted" />
    </div>
  );
}
