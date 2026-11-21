"use client";

import React, { useState, useEffect } from "react";

const WORDS = ["Academics.", "Communities.", "Opportunities.", "Marketplace."];

export function TypewriterRotator() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) {
      const timeout = setTimeout(() => {
        setPause(false);
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting) {
      if (subIndex === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % WORDS.length);
        return;
      }
      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev - 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else {
      if (subIndex === WORDS[index].length) {
        setPause(true);
        return;
      }
      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev + 1);
      }, 90);
      return () => clearTimeout(timeout);
    }
  }, [subIndex, index, isDeleting, pause]);

  return (
    <span className="inline-flex items-center min-w-[240px] sm:min-w-[340px]">
      <span className="bg-gradient-to-r from-primary via-violet-600 to-lavender-accent bg-clip-text text-transparent">
        {WORDS[index].substring(0, subIndex)}
      </span>
      <span className="inline-block w-[3px] h-[1em] ml-1 bg-primary rounded-full animate-pulse" />
    </span>
  );
}

