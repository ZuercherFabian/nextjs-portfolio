"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

type Props = {
  onSkills: () => void;
  onAboutMe: () => void;
};

type Section = {
  title: string;
  points: string[];
  image: string;
  imageAlt: string;
};

const sections: Section[] = [
  {
    title: "Verstehen",
    points: ["Discovery Workshops", "Problemstellung", "Zielgruppenanalyse", "Anforderungsaufnahme"],
    image: "/images/brainstorming.webp",
    imageAlt: "Sektion 1 Bild",
  },
  {
    title: "Planen",
    points: ["Produktstrategie", "MVP-Definition", "Feature-Priorisierung", "Roadmap-Erstellung"],
    image: "/images/roadmap.webp",
    imageAlt: "Sektion 2 Bild",
  },
  {
    title: "Konzipieren",
    points: ["User Experience Design", "Wireframing", "Prototyping"],
    image: "/images/design.webp",
    imageAlt: "Sektion 3 Bild",
  },
  {
    title: "Entwickeln",
    points: ["Technische Umsetzung", "Iterative Releases", "Skalierbare Architektur"],
    image: "/images/develop.webp",
    imageAlt: "Sektion 4 Bild",
  },
  {
    title: "Testen",
    points: ["Usability Testing", "Feedback Integration", "Validierung"],
    image: "/images/testing.webp",
    imageAlt: "Sektion 5 Bild",
  },
  {
    title: "Veröffentlichen",
    points: ["Deployment", "Launch Management", "Monitoring", "Performance Optimierung"],
    image: "/images/release.webp",
    imageAlt: "Sektion 6 Bild",
  },
  {
    title: "Optimieren",
    points: ["Statistische Auswertung", "Feature Iterationen", "Conversion Optimierung", "Kontinuierliche Weiterentwicklung"],
    image: "/images/optimization.webp",
    imageAlt: "Sektion 7 Bild",
  },
];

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

function TiltImage({ src, alt }: { src: string; alt: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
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
    <div style={{ perspective: "1000px" }} className="w-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={400}
          height={280}
          className="w-full h-auto rounded-lg"
        />
      </motion.div>
    </div>
  );
}

export default function Workflow({ onSkills, onAboutMe }: Props) {
  return (
    <motion.div className="min-h-screen p-8" exit={{ opacity: 0, transition: { duration: 0 } }}>
      {/* Überschrift mittig */}
      <div className="flex flex-col items-center text-center mb-12">
        <motion.h1
          className="text-6xl font-bold"
          style={{ color: "#392d7e" }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Workflow
        </motion.h1>
      </div>

            {/* Sektionen */}
      <div className="flex flex-col gap-16 md:gap-4">
        {sections.map((section, index) => {
          const isImageLeft = index % 2 === 1;
          const isFirst = index === 0;

          return (
            <motion.div
              key={index}
              className={`w-full md:w-[70%] mx-auto flex flex-col md:flex-row justify-center items-center ${
                isImageLeft ? "md:flex-row" : "md:flex-row-reverse"
              } gap-2 md:gap-10`}
              initial={{ y: 40, opacity: 0 }}
              {...(isFirst
                ? { animate: { y: 0, opacity: 1 } }
                : {
                    whileInView: { y: 0, opacity: 1 },
                    viewport: { once: true, amount: 0.3 },
                  })}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Text-Block */}
              <motion.div
                className="w-full md:w-auto order-2 m-2 md:order-none flex justify-center items-center"
                initial={{ opacity: 0, x: isImageLeft ? 30 : -30 }}
                {...(isFirst
                  ? { animate: { opacity: 1, x: 0 } }
                  : {
                      whileInView: { opacity: 1, x: 0 },
                      viewport: { once: true, amount: 0.3 },
                    })}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              >
                <div className="w-full md:max-w-md flex flex-col justify-center items-center text-center">
                  <h2
                    className="text-3xl font-bold mb-6"
                    style={{ color: "#51469c" }}
                  >
                    {section.title}
                  </h2>

                  <ul className="flex flex-col gap-2 items-center" style={{ color: "#6b5fa8" }}>
                    {section.points.map((point, i) => (
                      <li key={i}>• {point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Bild-Block */}
              <motion.div
                className="w-[85%] md:w-2/5 order-1 md:order-none flex justify-center items-center"
                initial={{ opacity: 0, scale: 0.95 }}
                {...(isFirst
                  ? { animate: { opacity: 1, scale: 1 } }
                  : {
                      whileInView: { opacity: 1, scale: 1 },
                      viewport: { once: true, amount: 0.3 },
                    })}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              >
                <TiltImage src={section.image} alt={section.imageAlt} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigations-Buttons */}
      <div className="flex justify-center gap-6 mt-12">
        <NavButton
          label="Skills"
          onClick={onSkills}
          delay={0.3}
          direction="left"
        />
        <NavButton
          label="Interessen"
          onClick={onAboutMe}
          delay={0.35}
          direction="right"
        />
      </div>
    </motion.div>
  );
}