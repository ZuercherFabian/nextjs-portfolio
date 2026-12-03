"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";

type NavigationProps = {
  currentView: string;
  onNavigate: (view: string) => void;
};

const navItems = [
  { key: "home", label: "Home" },
  { key: "projects", label: "Projekte" },
  { key: "skills", label: "Skills" },
  { key: "workflow", label: "Workflow" },
  { key: "aboutme", label: "Interessen" },
];

type Phase = "closed" | "bg-in" | "items-in" | "items-out" | "bg-out";

function HamburgerIcon({ open }: { open: boolean }) {
  const barStyle = {
    background: "linear-gradient(to right, #392d7e, #6b5fa8)",
    borderRadius: "4px",
  };

  return (
    <div className="relative w-6 h-5">
      <motion.span
        className="absolute left-0 w-full h-[3px]"
        style={barStyle}
        animate={
          open
            ? { top: "50%", rotate: 45, y: "-50%" }
            : { top: "0%", rotate: 0, y: "0%" }
        }
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute left-0 top-1/2 w-full h-[3px] -translate-y-1/2"
        style={barStyle}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute left-0 w-full h-[3px]"
        style={barStyle}
        animate={
          open
            ? { top: "50%", rotate: -45, y: "-50%" }
            : { top: "100%", rotate: 0, y: "-100%" }
        }
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </div>
  );
}

export default function Navigation({ currentView, onNavigate }: NavigationProps) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [fastClose, setFastClose] = useState(false);

  const isOverlayVisible = phase !== "closed";
  const isIconOpen = phase === "bg-in" || phase === "items-in" || phase === "items-out";

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "bg-in") {
      timeout = setTimeout(() => setPhase("items-in"), 200);
    } else if (phase === "items-out") {
      timeout = setTimeout(() => setPhase("bg-out"), 350);
    } else if (phase === "bg-out") {
      timeout = setTimeout(() => {
        setPhase("closed");
        setFastClose(false);
      }, fastClose ? 150 : 400);
    }

    return () => clearTimeout(timeout);
  }, [phase, fastClose]);

  function openMenu() {
    setFastClose(false);
    setPhase("bg-in");
  }

  function closeMenu() {
    if (phase === "items-in") {
      setFastClose(true);
      setPhase("items-out");
    }
  }

  function handleSelect(view: string) {
    onNavigate(view);
    setTimeout(() => {
      setFastClose(true);
      setPhase("items-out");
    }, 400);
  }

  function handleToggle() {
    if (phase === "closed") {
      openMenu();
    } else if (phase === "items-in") {
      closeMenu();
    }
  }

  const itemContainer: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
    exit: {
      transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
  };

  const itemVariant: Variants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.35, ease: "easeOut" },
    },
    exit: {
      y: -20,
      opacity: 0,
      transition: { duration: 0.25, ease: "easeIn" },
    },
  };

  // Desktop Bounce-Werte (Hintergrund skaliert, Text + Hintergrund heben sich an)
  const activeButtonScale = 1.35;
  const hoverButtonScale = 1.08;

  const backgroundVariants: Variants = {
    rest: { scale: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    hover: {
      scale: [1, hoverButtonScale, 1],
      y: -4,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    active: {
      scale: [1, activeButtonScale, 1],
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const textVariants: Variants = {
    rest: { y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    hover: { y: -4, transition: { duration: 0.4, ease: "easeOut" } },
    active: { y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex w-full justify-center gap-10 px-8 pt-10 pb-16">
        {navItems.map((item) => {
          const isActive = currentView === item.key;
          return (
            <motion.button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className="group relative px-5 py-2 rounded-lg text-xl font-medium transition-colors cursor-pointer"
              style={{
                color: isActive ? "#ffffff" : "rgba(107, 95, 168, 0.75)",
              }}
              initial="rest"
              animate={isActive ? "active" : "rest"}
              whileHover={!isActive ? "hover" : undefined}
            >
              {/* Hintergrund-/Box-Element, das frei skalieren darf */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                variants={backgroundVariants}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "linear-gradient(to right, #392d7e, #6b5fa8)",
                      boxShadow: "0 8px 20px rgba(57, 45, 126, 0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}

                {!isActive && (
                  <span
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(57, 45, 126, 0.05), rgba(107, 95, 168, 0.05))",
                      border: "2px solid rgba(83, 69, 163, 0.2)",
                      transition: "opacity 0.4s ease",
                    }}
                  />
                )}
              </motion.div>

              {/* Text bewegt sich jetzt synchron mit, aber ohne eigenen Scale */}
              <motion.span
                className="relative z-10 inline-block transition-colors"
                variants={textVariants}
              >
                {item.label}
              </motion.span>
            </motion.button>
          );
        })}
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden w-full flex justify-end px-6 py-6 relative z-50">
        <button
          onClick={handleToggle}
          className="cursor-pointer p-2"
          aria-label="Menü"
        >
          <HamburgerIcon open={isIconOpen} />
        </button>
      </div>

      <AnimatePresence>
        {isOverlayVisible && (
          <motion.div
            className="lg:hidden fixed inset-0 z-40 flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: fastClose ? 0.15 : 0.2,
              ease: "easeInOut",
            }}
            style={{
              background:
                "linear-gradient(135deg, rgb(237, 233, 254), rgb(255, 247, 237))",
            }}
          >
            <AnimatePresence>
              {phase === "items-in" && (
                <motion.div
                  className="flex flex-col items-center gap-6"
                  variants={itemContainer}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {navItems.map((item) => {
                    const isActive = currentView === item.key;
                    return (
                      <motion.button
                        key={item.key}
                        variants={itemVariant}
                        onClick={() => handleSelect(item.key)}
                        className="group relative px-8 py-3 rounded-lg text-2xl font-medium transition-colors cursor-pointer"
                        style={{
                          color: isActive ? "#ffffff" : "rgba(107, 95, 168, 0.75)",
                        }}
                      >
                        <motion.div
                          className="absolute inset-0 rounded-lg"
                          animate={isActive ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="nav-active-bg-mobile"
                              className="absolute inset-0 rounded-lg"
                              style={{
                                background:
                                  "linear-gradient(to right, #392d7e, #6b5fa8)",
                                boxShadow: "0 8px 20px rgba(57, 45, 126, 0.25)",
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 35,
                              }}
                            />
                          )}

                          {!isActive && (
                            <span
                              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
                              style={{
                                background:
                                  "linear-gradient(to right, rgba(57, 45, 126, 0.05), rgba(107, 95, 168, 0.05))",
                                border: "2px solid rgba(83, 69, 163, 0.2)",
                                transition: "opacity 0.4s ease",
                              }}
                            />
                          )}
                        </motion.div>

                        <span className="relative z-10 inline-block transition-colors">
                          {item.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}