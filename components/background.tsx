"use client";

import { motion } from "framer-motion";

type BackgroundProps = {
  currentView: string;
};

type BlobPosition = {
  top: string;
  left: string;
  width: string;
  height: string;
};

const positions: Record<string, BlobPosition[]> = {
  home: [
    { top: "-10%", left: "-10%", width: "45vw", height: "45vw" },
    { top: "70%", left: "40%", width: "35vw", height: "35vw" },
    { top: "-5%", left: "80%", width: "28vw", height: "28vw" },
    { top: "40%", left: "65%", width: "20vw", height: "20vw" },
  ],
  projects: [
    { top: "60%", left: "70%", width: "40vw", height: "40vw" },
    { top: "-10%", left: "10%", width: "30vw", height: "30vw" },
    { top: "20%", left: "60%", width: "25vw", height: "25vw" },
    { top: "75%", left: "5%", width: "22vw", height: "22vw" },
  ],
  skills: [
    { top: "10%", left: "60%", width: "38vw", height: "38vw" },
    { top: "65%", left: "-5%", width: "32vw", height: "32vw" },
    { top: "-8%", left: "-5%", width: "24vw", height: "24vw" },
    { top: "55%", left: "55%", width: "20vw", height: "20vw" },
  ],
  workflow: [
    { top: "-5%", left: "35%", width: "42vw", height: "42vw" },
    { top: "60%", left: "70%", width: "28vw", height: "28vw" },
    { top: "70%", left: "10%", width: "26vw", height: "26vw" },
    { top: "5%", left: "-8%", width: "22vw", height: "22vw" },
  ],
  aboutme: [
    { top: "65%", left: "35%", width: "40vw", height: "40vw" },
    { top: "-10%", left: "70%", width: "30vw", height: "30vw" },
    { top: "10%", left: "5%", width: "26vw", height: "26vw" },
    { top: "60%", left: "-8%", width: "22vw", height: "22vw" },
  ],
};

const colors = [
  "rgba(255, 103, 0, 0.05)",
  "rgba(255, 103, 0, 0.04)",
  "rgba(255, 159, 0, 0.04)",
  "rgba(255, 159, 0, 0.03)",
];

export default function Background({ currentView }: BackgroundProps) {
  const blobs = positions[currentView] ?? positions.home;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {blobs.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: pos.width,
            height: pos.height,
            background: `radial-gradient(circle, ${colors[i]}, transparent 70%)`,
          }}
          animate={{
            top: pos.top,
            left: pos.left,
          }}
          transition={{
            duration: 1.6,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}