"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import styles from "./skills.module.css";

type SkillCardProps = {
  title: string;
  terms: string[];
  icons: string[];
  iconNames: string[];
  delay?: number;
};

function IconWithTooltip({ icon, name }: { icon: string; name: string }) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    setPos({ x: e.clientX, y: e.clientY });
  }

  return (
    <div
      className={styles.iconWrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <Image
        src={icon}
        alt={name}
        width={40}
        height={40}
        className={styles.iconImage}
        priority
      />

      {mounted &&
        createPortal(
          <AnimatePresence>
            {hovered && (
              <motion.div
                className={styles.iconTooltip}
                style={{
                  left: pos.x + 20,
                  top: pos.y - 60,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.1, ease: "easeOut" }}
              >
                {name}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

function SkillCard({ title, terms, icons, iconNames, delay = 0 }: SkillCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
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
    <motion.div
      className={styles.cardWrapper}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay }}
    >
      <motion.div className={styles.cardTilt} style={{ rotateX, rotateY }}>
        <div className={styles.cardFace}>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardText}>{terms.join(" \u00B7 ")}</p>
            <div className={styles.iconGrid}>
              {icons.map((icon, i) => (
                <IconWithTooltip key={i} icon={icon} name={iconNames[i]} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const skillsData = [
  {
    title: "Entwicklung",
    terms: ["Webentwicklung", "Frontend-Technologien", "Softwarelösungen"],
    icons: [
      "/images/logos/react.svg",
      "/images/logos/nextjs.svg",
      "/images/logos/typescript.svg",
      "/images/logos/javascript.svg",
      "/images/logos/html5.svg",
      "/images/logos/css.svg",
      "/images/logos/tailwindcss.svg",
      "/images/logos/nodejs.svg",
      "/images/logos/csharp.svg",
      "/images/logos/python.svg"
    ],
    iconNames: [
      "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Node.js", "C#", "Python"
    ]
  },
  {
    title: "Design",
    terms: ["Illustration", "UI/UX", "Prototyping", "Usability", "Motion"],
    icons: [
      "/images/logos/Adobe_Illustrator.svg",
      "/images/logos/Adobe_Photoshop.svg",
      "/images/logos/figma.svg",
      "/images/logos/davinciresolve.svg",
      "/images/logos/Adobe_Premiere_Pro.svg",
      "/images/logos/Adobe_After_Effects.svg",
      "/images/logos/blender.svg",
    ],
    iconNames: [
      "Adobe Illustrator", "Adobe Photoshop", "Figma", "Davinci Resolve", "Adobe Premiere", "After Effects", "Blender"
    ]
  },
  {
    title: "KI",
    terms: ["Prompt Engineering", "KI-gestützte Entwicklung", "Recherche"],
    icons: [
      "/images/logos/claude-code.webp",
      "/images/logos/microsoft-copilot.svg",
      "/images/logos/ChatGPT_logo.svg",
      "/images/logos/perplexity.svg",
    ],
    iconNames: [
      "Claude Code", "Microsoft Copilot", "ChatGPT", "Perplexity"
    ]
  },
  {
    title: "Webplattformen",
    terms: ["Website-Management", "Cloud", "Versionskontrolle", "Deployment"],
    icons: [
      "/images/logos/wordpress.svg",
      "/images/logos/adobe-experience-manager.svg",
      "/images/logos/github.svg",
      "/images/logos/Amazon_Web.svg",
    ],
    iconNames: [
      "WordPress", "Adobe Experience Manager", "GitHub", "Amazon AWS"
    ]
  },
];

type Props = {
  onProjects: () => void;
  onWorkflow: () => void;
};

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

export default function Skills({ onProjects, onWorkflow }: Props) {
  const firstRow = skillsData.slice(0, 2);
  const secondRow = skillsData.slice(2, 4);

  return (
    <motion.div className="min-h-screen p-8" exit={{ opacity: 0, transition: { duration: 0 } }}>
      <div className="flex flex-col items-center text-center mb-16">
        <motion.h1
          className="text-6xl font-bold"
          style={{ color: "#392d7e" }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Skills
        </motion.h1>

        <motion.p
          className="mt-4 max-w-2xl"
          style={{ color: "#6b5fa8" }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Untertitel-Text hier einfügen.
        </motion.p>
      </div>

      <div className="flex flex-col gap-8 mx-auto mt-12">
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center sm:items-stretch">
          {firstRow.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              terms={skill.terms}
              icons={skill.icons}
              iconNames={skill.iconNames}
              delay={index * 0.15}
            />
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center sm:items-stretch">
          {secondRow.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              terms={skill.terms}
              icons={skill.icons}
              iconNames={skill.iconNames}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>

      {/* Navigations-Buttons */}
      <div className="flex justify-center gap-6 mt-8">
        <NavButton
          label="Projekte"
          onClick={onProjects}
          delay={0.3}
          direction="left"
        />
        <NavButton
          label="Workflow"
          onClick={onWorkflow}
          delay={0.35}
          direction="right"
        />
      </div>
    </motion.div>
  );
}