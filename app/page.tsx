"use client";

import { useEffect } from "react";
import CameraFeed from "@/components/CamerFeed";
import EyeBackground from "@/components/EyeBackground";

export default function Home() {
  useEffect(() => {
  speechSynthesis.getVoices();
}, []);
  return (
    <main className="relative flex min-h-screen font-[family-name:var(--font-courgette)] items-center justify-center overflow-hidden bg-gradient-to-br px-4 text-neutral-50">

      {/* Floating Eyes */}
      <EyeBackground />

      <div className="flex w-full max-w-md flex-col items-center gap-10">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-5xl font-semibold tracking-tight font-[family-name:var(--font-fredericka)] uppercase tracking-wide">
            Blink Monitor
          </h1>

          <p className="mt-3 text-md leading-relaxed tracking-wide text-neutral-400">
            A slightly judgmental AI watching your blinking habits.
          </p>
        </div>

        {/* Camera */}
        <CameraFeed />

        {/* Footer */}
        <p className="max-w-xs text-center text-sm leading-relaxed text-neutral-400">
          Try not blinking for 10 seconds and prepare to be roasted.
        </p>
      </div>
    </main>
  );
}