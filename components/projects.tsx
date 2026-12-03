"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import styles from "./projects.module.css";

type Props = {
  onHome: () => void;
  onSkills: () => void;
};

type ThumbProps = {
  src: string;
  alt: string;
  info: string;
  url?: string;
  variant?: "thumb" | "feature";
  priority?: boolean;
};

function LinkButton({ href, label }: { href: string; label: string }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative px-5 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        isolation: "isolate",
        background: "#ffffff",
        color: hover ? "#ffffff" : "#392d7e",
        border: "1px solid",
        borderColor: hover ? "transparent" : "rgba(107, 95, 168, 0.35)",
        cursor: "pointer",
        boxShadow: hover ? "0 8px 20px rgba(57, 45, 126, 0.25)" : "none",
        transition:
          "color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          zIndex: -1,
          background: "linear-gradient(to right, #392d7e, #6b5fa8)",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
      <span>{label}</span>
      <span>↗</span>
    </motion.a>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      className={styles.lightboxClose}
      onClick={onClick}
      aria-label="Schließen"
      whileHover={{ y: -4, scale: 1.15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      ✕
    </motion.button>
  );
}

function ProjectThumb({
  src,
  alt,
  info,
  url,
  variant = "thumb",
  priority = false,
}: ThumbProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  const isFeature = variant === "feature";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  function openLightbox() {
    setHovered(false);
    setOpen(true);
  }

  return (
    <>
      <div
        className={isFeature ? styles.featureWrapper : styles.thumbWrapper}
        role="button"
        tabIndex={0}
        aria-label={`${info} vergrößern`}
        onClick={openLightbox}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox();
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
      >
        <Image
          src={src}
          alt={alt || info}
          width={isFeature ? 600 : 160}
          height={isFeature ? 450 : 100}
          className={isFeature ? styles.projectImage : styles.thumbImage}
          priority={priority}
        />
      </div>

      {/* Tooltip nur bei kleinen Vorschaubildern */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {hovered && !open && (
              <motion.div
                key="tooltip"
                className={styles.thumbTooltip}
                style={{ left: pos.x + 20, top: pos.y - 60 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.1, ease: "easeOut" }}
              >
                {info}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Großansicht (ca. 90% des Bildschirms) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="lightbox"
                className={styles.lightboxOverlay}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className={styles.lightboxFrame}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className={styles.lightboxActions}>
                    {url && <LinkButton href={url} label="Website besuchen" />}
                    <CloseButton onClick={() => setOpen(false)} />
                  </div>
                  <Image
                    src={src}
                    alt={alt || info}
                    width={1600}
                    height={1000}
                    sizes="90vw"
                    className={styles.lightboxImage}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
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
      className="relative w-35 px-5 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        isolation: "isolate",
        background:
          "linear-gradient(to right, rgba(57, 45, 126, 0.08), rgba(107, 95, 168, 0.08))",
        color: hover ? "#ffffff" : "#392d7e",
        border: "none",
        cursor: "pointer",
        boxShadow: hover ? "0 8px 20px rgba(57, 45, 126, 0.25)" : "none",
        transition: "color 0.3s ease, box-shadow 0.3s ease",
      }}
      initial={{ y: 50, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
      whileHover={{ y: -4, scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          zIndex: -1,
          background: "linear-gradient(to right, #392d7e, #6b5fa8)",
          opacity: hover ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
      {direction === "left" && <span>←</span>}
      <span>{label}</span>
      {direction === "right" && <span>→</span>}
    </motion.button>
  );
}

// Platzhalter: Bildpfade, Titel, Infotexte und URLs durch echte Daten ersetzen
const demoThumbs = [
  { src: "/images/ivas-demo.webp", alt: "", info: "IVAS Demo" },
  { src: "/images/upHear-demo.webp", alt: "", info: "upHear Demo" },
  { src: "/images/upHear-demo-2.webp", alt: "", info: "Voice Isolation Demo" },
  { src: "/images/lc3plus-demo.webp", alt: "", info: "LC3plus Demo" },
  { src: "/images/allinga-demo.webp", alt: "", info: "Allinga Demo" },
];

const websiteThumbs = [
  { src: "/images/upHear-website.webp", alt: "", info: "upHear Website", url: "https://www.example.com" },
  { src: "/images/dsai-blog.webp", alt: "", info: "DSAI Blog", url: "https://www.example.com" },
  { src: "/images/ivas-website.webp", alt: "", info: "IVAS Website", url: "https://www.example.com" },
];

export default function Projects({ onHome, onSkills }: Props) {
  return (
    <motion.div
      className="min-h-screen p-8"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0 } }}
    >
      <div className="flex flex-col items-center text-center mb-16">
        <motion.h1
          className="text-6xl font-bold"
          style={{ color: "#392d7e" }}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Projekte
        </motion.h1>
      </div>

      {/* Projekt 1: Text links, Bild rechts */}
      <motion.div
        className="flex flex-col md:flex-row items-center gap-10 mb-6 max-w-6xl mx-auto"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <div className="flex-1 flex flex-col gap-4 text-left">
          <h2 className="text-3xl font-bold" style={{ color: "#392d7e" }}>
            Interaktive Demonstratoren
          </h2>
          <ul
            className="list-disc list-inside space-y-1 mb-2"
            style={{ color: "rgba(107, 95, 168, 0.9)" }}
          >
            <li>Umsetzung von mehr als 10 interaktiven Audio-Demonstratoren mit Next.js</li>
            <li>Entwicklung von Algorithmen zur parallelen Medienverarbeitung</li>
            <li>Erstellung von Illustrationen, Videoinhalten & Animationen</li>
            <li>Hosting auf AWS & Bereitstellung über CloudFront</li>
            <li>Versionsverwaltung mit Git</li>
          </ul>
          <p style={{ color: "rgba(107, 95, 168, 1)" }}>
            Beispielprojekt: AME Demonstrator
          </p>
          <p style={{ color: "rgba(107, 95, 168, 0.75)" }}>
            Interaktive Anwendung mit Überblick über die Audiocodecs und Audiotechnologien des Fraunhofer IIS.
          </p>
          <a
            href="https://d3bntyfy1haysf.cloudfront.net/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectButton}
          >
            AME Demo
          </a>
        </div>

        <div className="flex-1 w-full">
          <ProjectThumb
            src="/images/ame-demo-website.webp"
            alt="Projekt 1"
            info="AME Demonstrator"
            variant="feature"
            priority
          />
        </div>
      </motion.div>

      {/* Weitere interaktive Demonstratoren */}
      <motion.div
        className="max-w-6xl mx-auto mb-28"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <h3 className="text-2xl font-bold text-center mb-6" style={{ color: "#6b5fa8" }}>
          Weitere interaktive Demonstratoren
        </h3>
        <div className={styles.thumbRow}>
          {demoThumbs.map((item) => (
            <ProjectThumb key={item.src} {...item} />
          ))}
        </div>
      </motion.div>

      {/* Projekt 2: Bild links, Text rechts (Desktop) / Text zuerst (Mobile) */}
      <motion.div
        className="flex flex-col md:flex-row-reverse items-center gap-10 mb-6 max-w-6xl mx-auto"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="flex-1 flex flex-col gap-4 text-left">
          <h2 className="text-3xl font-bold" style={{ color: "#392d7e" }}>
            Websites
          </h2>
          <ul
            className="list-disc list-inside space-y-1 mb-2"
            style={{ color: "rgba(107, 95, 168, 0.9)" }}
          >
            <li>Umsetzung von 15 Websites & über 350 einzelnen Seiten</li>
            <li>Entwicklung mit WordPress & Adobe Experience Manager</li>
            <li>Neue Webauftritte, Relaunches & Redesigns</li>
            <li>Mehrsprachige Websites mit bis zu sechs Sprachversionen</li>
            <li>SEO-Optimierung & Analyse von Nutzungsstatistiken</li>
          </ul>
          <p style={{ color: "rgba(107, 95, 168, 1)" }}>
            Beispielprojekt: mpegh.com
          </p>
          <p style={{ color: "rgba(107, 95, 168, 0.75)" }}>
            Website zum Audiostandard MPEG-H mit integriertem Blog und umfangreichem Download-Bereich.
          </p>
          <a
            href="https://www.mpegh.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectButton}
          >
            mpegh.com
          </a>
        </div>

        <div className="flex-1 w-full">
          <ProjectThumb
            src="/images/mpegh.webp"
            alt="Projekt 2"
            info="mpegh.com"
            url="https://www.mpegh.com"
            variant="feature"
            priority
          />
        </div>
      </motion.div>

      {/* Weitere Websites */}
      <motion.div
        className="max-w-6xl mx-auto mb-28"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <h3 className="text-2xl font-bold text-center mb-6" style={{ color: "#6b5fa8" }}>
          Weitere Websites
        </h3>
        <div className={styles.thumbRow}>
          {websiteThumbs.map((item) => (
            <ProjectThumb key={item.src} {...item} />
          ))}
        </div>
      </motion.div>

      {/* Navigations-Buttons */}
      <div className="flex justify-center gap-6 mt-8">
        <NavButton
          label="Home"
          onClick={onHome}
          delay={0.3}
          direction="left"
        />
        <NavButton
          label="Skills"
          onClick={onSkills}
          delay={0.35}
          direction="right"
        />
      </div>
    </motion.div>
  );
}