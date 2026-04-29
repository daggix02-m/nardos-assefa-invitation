"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RollingTextProps = {
  text: string;
  className?: string;
  spaceWidth?: string;
  letterGap?: string;
  duplicateCount?: number;
  rollDuration?: number;
  staggerDelay?: number;
  blurIntensity?: number;
  autoPlay?: boolean;
  textColor?: string;
  animationPattern?: "sequential" | "alternating";
};

function CharacterColumn({
  character,
  spaceWidth,
  duplicateCount,
  rollDuration,
  delay,
  blurIntensity,
  isAnimating,
  textColor,
  animationPattern,
  characterIndex,
}: {
  character: string;
  spaceWidth: string;
  duplicateCount: number;
  rollDuration: number;
  delay: number;
  blurIntensity: number;
  isAnimating: boolean;
  textColor: string;
  animationPattern: "sequential" | "alternating";
  characterIndex: number;
}) {
  if (character === " ") {
    return <span className="inline-block" style={{ width: spaceWidth }} aria-hidden="true" />;
  }

  const duplicates = Array(duplicateCount).fill(character);
  const totalScroll = (duplicateCount - 1) * 100;
  const isOddPosition = characterIndex % 2 === 0;
  const rollFromBottom = animationPattern === "alternating" && !isOddPosition;

  const initialY = rollFromBottom ? -totalScroll : 0;
  const finalY = rollFromBottom ? 0 : -totalScroll;

  return (
    <span
      className="relative inline-flex h-[1em] overflow-hidden align-middle"
      aria-hidden="true"
    >
      <span
        className="flex flex-col items-center"
        style={{
          transform: `translateY(${initialY}%)`,
          animation: isAnimating
            ? `rollToFinal ${rollDuration}s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s forwards`
            : undefined,
          ["--roll-final" as string]: `${finalY}%`,
        }}
      >
        {duplicates.map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="flex h-[1em] items-center justify-center"
            style={{
              color: textColor,
              filter: "blur(0px)",
              animation: isAnimating
                ? `rollBlur ${rollDuration}s ease-out ${delay}s forwards`
                : undefined,
              ["--roll-blur" as string]: `${blurIntensity}px`,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function RollingText({
  text,
  className,
  spaceWidth = "0.32em",
  letterGap = "0.02em",
  duplicateCount = 8,
  rollDuration = 2,
  staggerDelay = 0.1,
  blurIntensity = 8,
  autoPlay = true,
  textColor = "#ffffff",
  animationPattern = "sequential",
}: RollingTextProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!autoPlay || hasStarted.current) {
      return;
    }

    const timer = setTimeout(() => {
      setIsAnimating(true);
      hasStarted.current = true;
    }, 100);

    return () => clearTimeout(timer);
  }, [autoPlay]);

  const replay = () => {
    setIsAnimating(false);
    setTimeout(() => setIsAnimating(true), 50);
  };

  return (
    <span
      className={cn("inline-flex cursor-pointer select-none items-center justify-center", className)}
      style={{ gap: letterGap }}
      onClick={replay}
      aria-label={text}
    >
      {text.split("").map((character, index) => (
        <CharacterColumn
          key={`${character}-${index}`}
          character={character}
          spaceWidth={spaceWidth}
          duplicateCount={duplicateCount}
          rollDuration={rollDuration}
          delay={index * staggerDelay}
          blurIntensity={blurIntensity}
          isAnimating={isAnimating}
          textColor={textColor}
          animationPattern={animationPattern}
          characterIndex={index}
        />
      ))}
    </span>
  );
}
