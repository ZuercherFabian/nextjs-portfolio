"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  DotLottieReact,
  type DotLottie,
} from "@lottiefiles/dotlottie-react";

type Props = {
  onOpenProjects: () => void;
  onOpenSkills: () => void;
  onOpenWorkflow: () => void;
  onOpenAboutMe: () => void;
};

const words = [
  { text: "Developer", gradient: "linear-gradient(to right, #392d7e, #6b5fa8)" },
  { text: "Designer", gradient: "linear-gradient(to right, #FF6700, #FF9F00)" },
];

const maxWordLength = Math.max(...words.map((w) => w.text.length));

type Phase = "typing" | "holding" | "deleting" | "waiting";

function AnimatedRole() {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const typeSpeed = 330;
    const deleteSpeed = 100;
    const holdTime = 3000;
    const emptyPause = 800;

    let timeout: ReturnType<typeof setTimeout>;

    const currentWord = words[wordIndex].text;

    if (phase === "typing") {
      if (length < currentWord.length) {
        timeout = setTimeout(() => setLength((l) => l + 1), typeSpeed);
      } else {
        setPhase("holding");
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => setPhase("deleting"), holdTime);
    } else if (phase === "deleting") {
      if (length > 0) {
        timeout = setTimeout(() => setLength((l) => l - 1), deleteSpeed);
      } else {
        setPhase("waiting");
      }
    } else if (phase === "waiting") {
      timeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % words.length);
        setPhase("typing");
      }, emptyPause);
    }

    return () => clearTimeout(timeout);
  }, [phase, length, wordIndex]);

  const currentWord = words[wordIndex].text;
  const currentGradient = words[wordIndex].gradient;
  const display = currentWord.slice(0, length);

  const letter: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.08, ease: "easeIn" },
    },
  };

  return (
    <span className="fx-role-float relative inline-block select-none pb-2">
      <span
        className="inline-block text-left pb-1 leading-[1.3]"
        style={{ width: `${maxWordLength}ch` }}
      >
        <span
          className="inline-flex"
          style={{
            backgroundImage: currentGradient,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          <AnimatePresence initial={false}>
            {display.split("").map((char, i) => (
              <motion.span
                key={`${wordIndex}-${i}`}
                variants={letter}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </AnimatePresence>
        </span>
      </span>
    </span>
  );
}

type VideoItem = {
  type: "image" | "lottie";
  src: string;
  title: string;
  description: string;
};

function Box({
  item,
  index,
  onOpen,
  lottieRefs,
}: {
  item: VideoItem;
  index: number;
  onOpen: (i: number) => void;
  lottieRefs: React.MutableRefObject<(DotLottie | null)[]>;
}) {
  const [isHovered, setIsHovered] = useState(false);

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
    setIsHovered(false);
    const lottie = lottieRefs.current[index];
    if (lottie) lottie.stop();
  }

  function handleMouseEnter() {
    setIsHovered(true);
    lottieRefs.current[index]?.play();
  }

  return (
    <div
      style={{ perspective: "1000px" }}
      className="w-[40vw] lg:w-[clamp(10vw,16vw,18rem)] aspect-[1/1] flex-shrink-0"
    >
      <motion.div
        onClick={() => onOpen(index)}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="cursor-pointer rounded-2xl flex flex-col items-center justify-start gap-1 w-full h-full"
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{
          padding: "1.25rem 1.25rem 2rem 1.25rem",
          background: isHovered
            ? "linear-gradient(to right, rgba(255, 103, 0, 0.05), rgba(255, 159, 0, 0.05))"
            : "linear-gradient(to right, rgba(57, 45, 126, 0.05), rgba(152, 99, 252, 0.05))",
          border: isHovered
            ? "2px solid rgba(255, 131, 0, 0.2)"
            : "2px solid rgba(83, 69, 163, 0.2)",
          boxShadow: isHovered ? "0 8px 20px rgba(255, 103, 0, 0.2)" : "none",
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
          transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        }}
      >
        <div className="flex-1 w-full flex items-center justify-center">
          {item.type === "lottie" ? (
            <DotLottieReact
              src={item.src}
              loop
              autoplay={false}
              dotLottieRefCallback={(dotLottie) => {
                lottieRefs.current[index] = dotLottie;
              }}
              className={`w-full h-auto max-h-full object-contain rounded-lg transition-transform duration-300 ease-in-out ${
                isHovered ? "scale-110" : "scale-95"
              }`}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.src}
              alt={item.title}
              className={`w-full h-auto max-h-full object-contain rounded-lg transition-transform duration-300 ease-in-out ${
                isHovered ? "scale-110" : "scale-95"
              }`}
            />
          )}
        </div>

        <span
          className="text-center transition-transform duration-300 ease-in-out"
          style={{
            fontSize: "1rem",
            color: "#392d7e",
            fontWeight: 500,
            transform: isHovered ? "translateY(10px)" : "translateY(0)",
          }}
        >
          {item.title}
        </span>

        {item.description && (
          <p className="text-[rgba(107,95,168,0.55)] text-center">
            {item.description}
          </p>
        )}
      </motion.div>
    </div>
  );
}

// Reine CSS-Animation für das Schweben (respektiert prefers-reduced-motion)
const fxStyle = `
.fx-role-float {
  animation: fx-role-float 3s ease-in-out infinite;
}
@keyframes fx-role-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) {
  .fx-role-float { animation: none; }
}
`;

export default function Home({
  onOpenProjects,
  onOpenSkills,
  onOpenWorkflow,
  onOpenAboutMe,
}: Props) {
  const lottieRefs = useRef<(DotLottie | null)[]>([]);

  const videoItems: VideoItem[] = [
    {
      type: "image",
      src: "/images/projekte.webp",
      title: "Projekte",
      description: "",
    },
    {
      type: "image",
      src: "/images/skills.webp",
      title: "Skills",
      description: "",
    },
    {
      type: "image",
      src: "/images/workflow.webp",
      title: "Workflow",
      description: "",
    },
    {
      type: "image",
      src: "/images/interessen.webp",
      title: "Interessen",
      description: "",
    },
  ];

  const handleOpen = (i: number) => {
    if (i === 0) onOpenProjects();
    if (i === 1) onOpenSkills();
    if (i === 2) onOpenWorkflow();
    if (i === 3) onOpenAboutMe();
  };

  return (
    <div className="overflow-hidden pr-4 pl-4 pt-1 flex items-center justify-center">
      <style>{fxStyle}</style>

      <div className="flex flex-col lg:flex-row items-center justify-center lg:gap-48 w-full">
        <motion.div
          className="flex flex-col items-center justify-center text-center"
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portrait.webp"
            alt="Profilbild"
            className="w-auto h-96 lg:h-96 object-contain mb-6"
          />

          <h1 className="text-6xl font-bold mb-4 text-[rgba(57,45,126,0.6)]">
            Ich bin ein <AnimatedRole />
          </h1>
          <p className="text-xl text-[rgba(107,95,168,0.55)] mt-8">
            Dein Subtitle oder Beschreibung
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col items-center justify-center gap-6 mt-10 lg:mt-0 mb-10 lg:mb-0 py-4"
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="flex justify-center gap-6 py-2">
            <Box item={videoItems[0]} index={0} onOpen={handleOpen} lottieRefs={lottieRefs} />
            <Box item={videoItems[1]} index={1} onOpen={handleOpen} lottieRefs={lottieRefs} />
          </div>
          <div className="flex justify-center gap-6 py-2">
            <Box item={videoItems[2]} index={2} onOpen={handleOpen} lottieRefs={lottieRefs} />
            <Box item={videoItems[3]} index={3} onOpen={handleOpen} lottieRefs={lottieRefs} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}