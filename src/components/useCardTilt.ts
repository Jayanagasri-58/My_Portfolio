"use client";

import { useCallback } from "react";
import type { PointerEvent } from "react";
import { useReducedMotion, useSpring } from "framer-motion";

export function useCardTilt(maxAngle = 6) {
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 22, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 22, mass: 0.4 });

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (shouldReduceMotion || event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      rotateX.set(((bounds.height / 2 - y) / bounds.height) * maxAngle);
      rotateY.set(((x - bounds.width / 2) / bounds.width) * maxAngle);
    },
    [maxAngle, rotateX, rotateY, shouldReduceMotion]
  );

  const onPointerLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return {
    style: { rotateX, rotateY, transformPerspective: 950, transformStyle: "preserve-3d" as const },
    onPointerMove,
    onPointerLeave,
  };
}
