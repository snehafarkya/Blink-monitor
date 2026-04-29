"use client";

import { useEffect, useRef } from "react";
import { calculateEAR } from "@/utils/ear";
import { speak } from "@/utils/voice";

const LEFT_EYE_INDEXES = [33, 160, 158, 133, 153, 144];

export function useBlinkDetection(
  videoRef: React.RefObject<HTMLVideoElement>,
  isActive: boolean,
  setSeconds: React.Dispatch<React.SetStateAction<number>>
) {
  const lastBlink = useRef(Date.now());
  const animationRef = useRef<number | null>(null);
  const hasFaceBeenDetected = useRef(false);

  useEffect(() => {
    if (!isActive || !videoRef.current) return;

    // Reset everything when camera starts
    lastBlink.current = Date.now();
    hasFaceBeenDetected.current = false;
    setSeconds(0);

    const loadScript = (src: string) => {
      return new Promise((resolve) => {
        const existing = document.querySelector(
          `script[src="${src}"]`
        );

        if (existing) {
          resolve(true);
          return;
        }

        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = resolve;

        document.body.appendChild(script);
      });
    };

    const init = async () => {
      await loadScript(
        "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js"
      );

      // Wait until video is ready
      await new Promise((resolve) => {
        const checkVideo = () => {
          if (
            videoRef.current &&
            videoRef.current.readyState === 4
          ) {
            resolve(true);
          } else {
            requestAnimationFrame(checkVideo);
          }
        };

        checkVideo();
      });

      // @ts-ignore
      const faceMesh = new window.FaceMesh({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
      });

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      faceMesh.onResults((results: any) => {
        if (!results.multiFaceLandmarks?.length) return;

        // First face detection
        if (!hasFaceBeenDetected.current) {
          hasFaceBeenDetected.current = true;
          lastBlink.current = Date.now();
        }

        const landmarks = results.multiFaceLandmarks[0];

        const leftEye = LEFT_EYE_INDEXES.map((i) => [
          landmarks[i].x,
          landmarks[i].y,
        ]);

        const ear = calculateEAR(leftEye);

        // Blink detected
        if (ear < 0.2) {
          lastBlink.current = Date.now();
          setSeconds(0);
        }

        const diff = Date.now() - lastBlink.current;

        const currentSeconds = Math.floor(diff / 1000);

        setSeconds(currentSeconds);

        // Speak only after 10 seconds
        if (currentSeconds >= 10) {
          speak();

          // reset after speaking
          lastBlink.current = Date.now();
          setSeconds(0);
        }
      });

      const detect = async () => {
        if (
          videoRef.current &&
          videoRef.current.readyState === 4
        ) {
          try {
            await faceMesh.send({
              image: videoRef.current,
            });
          } catch (err) {
            console.warn(err);
          }
        }

        animationRef.current = requestAnimationFrame(detect);
      };

      detect();
    };

    init();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [videoRef, isActive, setSeconds]);
}