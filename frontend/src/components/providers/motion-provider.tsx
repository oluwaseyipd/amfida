"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { MOTION_TRANSITION } from "@/lib/motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={MOTION_TRANSITION.base}>
      {children}
    </MotionConfig>
  );
}
