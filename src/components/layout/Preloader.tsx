"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CapaLogo } from "@/components/brand/CapaLogo";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced =
      prefersReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setIsVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let rafId = 0;
    const delayMs = 200;
    const countDurationMs = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;

      if (elapsed < delayMs) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const raw = Math.min((elapsed - delayMs) / countDurationMs, 1);
      // Fast ease-out progression from 00% to 100%
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setProgress(100);
        document.body.style.overflow = previousOverflow;
        setIsVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const formattedProgress = String(progress).padStart(2, "0");

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="capa-preloader"
          role="status"
          aria-label="Carregando Capa Eventos"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.55,
              ease: EASE_CURTAIN,
            },
          }}
          className="fixed inset-0 z-[100] flex min-h-[100dvh] w-full flex-col items-center justify-center border-b border-[#E2E8F0] bg-[#F8F9FA] px-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              ease: EASE_OUT_EXPO,
            }}
            className="flex flex-col items-center"
          >
            {/* Official Capa Eventos Logo (CP #0066B3 + CAPA #D71920) */}
            <CapaLogo variant="stacked" showSubtitle={false} />

            {/* Thin Editorial Progress Bar (GPU-only transform: scaleX) */}
            <div className="mt-7 h-[2px] w-48 overflow-hidden bg-slate-200">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 0.2,
                  duration: 0.9,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ transformOrigin: "left center" }}
                className="relative h-full w-full bg-[#0066B3]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-6 bg-[#D71920]"
                />
              </motion.div>
            </div>

            {/* Mono Counter + City Caption */}
            <div className="mt-3 flex w-48 items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
              <span className="text-[#64748B]">LONDRINA • PR</span>
              <span className="tabular-nums text-[#0F172A]">
                {formattedProgress}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
