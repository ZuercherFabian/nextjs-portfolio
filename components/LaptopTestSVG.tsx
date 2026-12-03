"use client";

import { useEffect, useRef } from "react";

export default function LaptopTestSVG() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/animation/laptop-test2.svg")
      .then((res) => res.text())
      .then((svgText) => {
        if (containerRef.current) {
          containerRef.current.innerHTML = svgText;

          // Script-Tags manuell ausführen, da innerHTML sie nicht automatisch startet
          const scripts = containerRef.current.querySelectorAll("script");
          scripts.forEach((oldScript) => {
            const newScript = document.createElement("script");
            Array.from(oldScript.attributes).forEach((attr) => {
              newScript.setAttribute(attr.name, attr.value);
            });
            newScript.textContent = oldScript.textContent;
            oldScript.parentNode?.replaceChild(newScript, oldScript);
          });
        }
      });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full [&_svg]:w-full [&_svg]:h-full"
    />
  );
}