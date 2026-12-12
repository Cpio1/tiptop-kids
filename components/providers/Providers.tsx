"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { LanguageProvider } from "./LanguageProvider";
import { RevealObserver } from "./RevealObserver";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
          {children}
          <RevealObserver />
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}
