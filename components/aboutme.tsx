"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

type Props = {
  onWorkflow: () => void;
  onHome: () => void;
};

type Box = {
  image: string;
  imageAlt: string;
  title: string;
  text: string;
};

const boxes: Box[] = [
  {
    image: "/images/art.webp",
    imageAlt: "Box 3 Bild",
    title: "Kunst",
    text: "Zeichnen · Digitales & analoges Coloring · Illustration · 3D-Modellierung · Animation & Motion",
  },
  {
    image: "/images/sport.webp",
    imageAlt: "Box 1 Bild",
    title: "Sport",
    text: "10+ Jahre Erfahrung als Fußballtrainer · Fußball · Fitness · Wandern · Radfahren",
  },
  {
    image: "/images/music.webp",
    imageAlt: "Box 2 Bild",
    title: "Musik",
    text: "10+ Jahre als aktives Bandmitglied · Gesang · Schlagzeug & Cajón · Live-Musik",
  },

];

function TiltImage({ src, alt }: { src: string; alt: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 15,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      style={{ perspective: "1000px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mb-6"
    >
      <motion.div style={{ rotateX, rotateY }}>
        <Image
          src={src}
          alt={alt}
          width={200}
          height={140}
          className="w-[80%] h-auto rounded-lg mx-auto"
        />
      </motion.div>
    </div>
  );
}

function NavButton({
  label,
  onClick,
  delay,
  direction,
}: {
  label: string;
  onClick: () => void;
  delay: number;
  direction: "left" | "right";
}) {
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setReady(true), delay * 1000);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <motion.button
      className="w-35 px-5 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover
          ? "linear-gradient(to right, #392d7e, #6b5fa8)"
          : "linear-gradient(to right, rgba(57, 45, 126, 0.08), rgba(107, 95, 168, 0.08))",
        color: hover ? "#ffffff" : "#392d7e",
        border: "none",
        cursor: "pointer",
        boxShadow: hover ? "0 8px 20px rgba(57, 45, 126, 0.25)" : "none",
        transition: "background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",
      }}
      initial={{ y: 50, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {direction === "left" && <span>←</span>}
      <span>{label}</span>
      {direction === "right" && <span>→</span>}
    </motion.button>
  );
}

export default function AboutMe({ onWorkflow, onHome }: Props) {
  return (
    <motion.div className="min-h-screen p-8" exit={{ opacity: 0, transition: { duration: 0 } }}>
      {/* Überschrift + Untertitel mittig */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.h1
          className="text-6xl font-bold"
          style={{ color: "#392d7e" }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Interessen
        </motion.h1>

        <motion.p
          className="mt-4 max-w-2xl"
          style={{ color: "#6b5fa8" }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          
        </motion.p>
      </div>

      {/* Boxen */}
      <div className="flex flex-col md:flex-row items-start justify-center gap-20 mb-12">
        {boxes.map((box, index) => (
          <motion.div
            key={index}
            className="w-full md:w-1/3 flex flex-col items-center text-center"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1, ease: "easeOut" }}
          >
            <TiltImage src={box.image} alt={box.imageAlt} />

            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#392d7e" }}
            >
              {box.title}
            </h2>

            <p
              className="ml-12 mr-12"
              style={{ color: "#6b5fa8" }}
            >
              {box.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Navigations-Buttons */}
      <div className="flex justify-center gap-6">
        <NavButton
          label="Workflow"
          onClick={onWorkflow}
          delay={0.3}
          direction="left"
        />
        <NavButton
          label="Home"
          onClick={onHome}
          delay={0.35}
          direction="right"
        />
      </div>
    </motion.div>
  );
}