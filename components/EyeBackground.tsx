"use client";

import { motion } from "framer-motion";

const eyes = Array.from({ length: 15 });

export default function EyeBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {eyes.map((_, i) => {
        const size = Math.random() * 40 + 20;
        const left = Math.random() * 100;
        const delay = Math.random() * 5;

        return (
          <motion.div
            key={i}
            initial={{
              y: "110vh",
              opacity: 0,
            }}
            animate={{
              y: "-10vh",
              opacity: 0.12,
            }}
            transition={{
              duration: 18 + Math.random() * 10,
              repeat: Infinity,
              delay,
              ease: "linear",
            }}
            style={{
              left: `${left}%`,
              width: size,
              height: size,
            }}
            className="absolute text-3xl"
          >
            👁️
          </motion.div>
        );
      })}
    </div>
  );
}