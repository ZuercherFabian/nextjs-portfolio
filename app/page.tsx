"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import Navigation from "@/components/navigation";
import Home from "@/components/home";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Workflow from "@/components/workflow";
import AboutMe from "@/components/aboutme";
import Background from "@/components/background";

export default function Page() {
  const [currentView, setCurrentView] = useState("home");

  function handleNavigate(view: string) {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurrentView(view);
  }

  return (
    <div className="relative min-h-screen">
      <Background currentView={currentView} />

      <div className="relative z-10">
        <Navigation currentView={currentView} onNavigate={handleNavigate} />

        <AnimatePresence mode="wait">
          {currentView === "home" && (
            <Home
              key="home"
              onOpenProjects={() => handleNavigate("projects")}
              onOpenSkills={() => handleNavigate("skills")}
              onOpenWorkflow={() => handleNavigate("workflow")}
              onOpenAboutMe={() => handleNavigate("aboutme")}
            />
          )}

          {currentView === "projects" && (
            <Projects
              key="projects"
              onHome={() => handleNavigate("home")}
              onSkills={() => handleNavigate("skills")}
            />
          )}

          {currentView === "skills" && (
            <Skills
              key="skills"
              onProjects={() => handleNavigate("projects")}
              onWorkflow={() => handleNavigate("workflow")}
            />
          )}

          {currentView === "workflow" && (
            <Workflow
              key="workflow"
              onSkills={() => handleNavigate("skills")}
              onAboutMe={() => handleNavigate("aboutme")}
            />
          )}

          {currentView === "aboutme" && (
            <AboutMe
              key="aboutme"
              onWorkflow={() => handleNavigate("workflow")}
              onHome={() => handleNavigate("home")}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}