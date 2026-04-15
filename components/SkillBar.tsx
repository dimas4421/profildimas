"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface SkillBarProps {
  name: string;
  level: number;
}

export default function SkillBar({ name, level }: SkillBarProps) {
  const { ref, isVisible } = useScrollReveal(0.3);

  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium text-gray-700">{name}</span>
        <span className="text-gray-400 text-xs">{level}%</span>
      </div>
      <div className="h-[6px] bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
          style={{ width: isVisible ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}