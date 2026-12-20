"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export function MotionPause() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    setPaused(root.hasAttribute("data-motion-paused"));
    root.setAttribute("data-motion-ready", "");
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = !root.hasAttribute("data-motion-paused");
    root.toggleAttribute("data-motion-paused", next);
    setPaused(next);
    try { localStorage.setItem("tvk-motion-paused", String(next)); } catch {}
  }

  return (
    <button className="studio-motion-pause" type="button" onClick={toggle}>
      {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}

export function MotionPreference() {
  return <script dangerouslySetInnerHTML={{ __html:
    'try { document.documentElement.toggleAttribute("data-motion-paused", localStorage.getItem("tvk-motion-paused") === "true"); } catch {}',
  }} />;
}
