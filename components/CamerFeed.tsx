"use client";

import { useEffect, useRef, useState } from "react";
import { useBlinkDetection } from "@/hooks/useBlinkDetection";
import { motion } from "framer-motion";
import Image from "next/image";
export default function CameraFeed() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [seconds, setSeconds] = useState(0);
  const [cameraOn, setCameraOn] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  // Blink detection
 useBlinkDetection(videoRef, cameraOn, setSeconds);

  // Attach stream after video renders
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;

      videoRef.current.play().catch(console.error);
    }
  }, [stream]);

  // Timer
  // useEffect(() => {
  //   if (!cameraOn) return;

  //   const interval = setInterval(() => {
  //     setSeconds((prev) => prev + 1);
  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, [cameraOn]);

  // Start camera
  const startCamera = async () => {
    try {
      const mediaStream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
        });

      setCameraOn(true);
      setStream(mediaStream);
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  // Stop camera
  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setStream(null);
    setCameraOn(false);
    setSeconds(0);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">

      {/* Camera Card */}
      <motion.div
        layout
        className="relative w-full max-w-md overflow-hidden rounded-[32px] border border-neutral-200 bg-white/70 shadow-2xl backdrop-blur-xl"
      >
        {cameraOn ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full aspect-video object-cover scale-x-[-1]"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center bg-neutral-100">
            <div className="mb-4 text-6xl bg-black rounded-full">
              <Image src="/icon.png" alt="Camera Off" width={64} height={64} />
            </div>

            <p className="text-sm text-neutral-500">
              Camera is currently off
            </p>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />

        {/* LIVE Badge */}
        {cameraOn && (
          <div className="absolute top-4 right-4 rounded-full bg-black/80 px-3 py-1 text-xs text-white backdrop-blur">
            LIVE
          </div>
        )}
      </motion.div>

      {/* Timer */}
      <div className="text-center">
        <p className="text-sm text-neutral-500">
          No blink duration
        </p>

        <h2 className="text-5xl font-semibold font-[family-name:var(--font-geistSans)]  tracking-tight text-neutral-600">
          {seconds}s
        </h2>
      </div>

      {/* Buttons */}
      {!cameraOn ? (
        <button
          onClick={startCamera}
          className="rounded-full bg-neutral-200 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:scale-[1.02] hover:opacity-90"
        >
          Start Camera
        </button>
      ) : (
        <button
          onClick={stopCamera}
          className="rounded-full bg-red-500 px-6 py-3 text-sm font-medium text-white transition hover:scale-[1.02] hover:opacity-90"
        >
          Stop Camera
        </button>
      )}
    </div>
  );
}