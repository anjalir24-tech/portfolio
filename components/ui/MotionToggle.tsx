"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button type="button" className="map-toggle icon-button" data-paused={paused}
      aria-label={paused ? "Play map animation" : "Pause map animation"}
      onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
    </button>
  );
}
