"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export const CATEGORIES = [
  { key: "hair",        label: "Hair",        icon: "/elements/hair-01.svg" },
  { key: "eyes",        label: "Eyes",        icon: "/elements/eye-01.svg" },
  { key: "nose",        label: "Nose",        icon: "/elements/nose-01.png" },
  { key: "mouth",       label: "Mouth",       icon: "/elements/mouth-01.svg" },
  { key: "facial_hair", label: "Facial Hair", icon: "/elements/beard-01.svg" },
] as const;

export type Category = (typeof CATEGORIES)[number]["key"];

interface CategoryNavProps {
  active: Category;
  onChange: (category: Category) => void;
}

export default function CategoryNav({ active, onChange }: CategoryNavProps) {
  return (
    <nav
      className="flex flex-col items-center gap-3 py-4 px-2"
      aria-label="Avatar categories"
    >
      {CATEGORIES.map(({ key, label, icon }) => {
        const isActive = active === key;
        return (
          <motion.button
            key={key}
            onClick={() => onChange(key)}
            title={label}
            aria-label={label}
            aria-pressed={isActive}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="relative flex items-center justify-center rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
            style={{
              width: 56,
              height: 56,
              backgroundColor: isActive ? "#FFF1D1" : "rgba(255,241,209,0.35)",
              boxShadow: isActive ? "0 4px 12px rgba(0,0,0,0.10)" : "none",
            }}
            transition={{ type: "spring" as const, stiffness: 400, damping: 24 }}
          >
            {isActive && (
              <motion.span
                layoutId="cat-bg"
                className="absolute inset-0 rounded-2xl"
                style={{ backgroundColor: "#FFF1D1" }}
                transition={{ type: "spring" as const, stiffness: 380, damping: 30 }}
              />
            )}
            <div className="relative z-10 h-7 w-7">
              <Image
                src={icon}
                alt={label}
                fill
                className="object-contain"
                style={{ opacity: isActive ? 1 : 0.6 }}
              />
            </div>
          </motion.button>
        );
      })}
    </nav>
  );
}

