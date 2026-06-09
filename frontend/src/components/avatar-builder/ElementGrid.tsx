"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { AvatarElement } from "@/lib/directus";

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
  exit:   { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const itemVariants = {
  hidden:   { opacity: 0, scale: 0.82, y: 10 },
  visible:  { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 320, damping: 22 } },
  exit:     { opacity: 0, scale: 0.88, transition: { duration: 0.12 } },
};

interface ElementGridProps {
  elements: AvatarElement[];
  selectedId: string | null;
  categoryKey: string;
  onSelect: (element: AvatarElement) => void;
}

export default function ElementGrid({ elements, selectedId, categoryKey, onSelect }: ElementGridProps) {
  if (elements.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm" style={{ color: "#9b7c4d" }}>
          Aucun élément pour cette catégorie.
        </p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={categoryKey}
        variants={gridVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="grid grid-cols-3 gap-4 p-6"
      >
        {elements.map((el) => {
          const isSelected = selectedId === el.id;
          return (
            <motion.button
              key={el.id}
              variants={itemVariants}
              whileHover={{ scale: 1.07, transition: { type: "spring", stiffness: 400 } }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelect(el)}
              aria-pressed={isSelected}
              title={el.label}
              className="relative flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              style={{
                backgroundColor: isSelected ? "#FFCF6F" : "rgba(255,241,209,0.7)",
                border: `2px solid ${isSelected ? "#E4A84A" : "transparent"}`,
              }}
            >
              {/* Selection ring */}
              {isSelected && (
                <motion.span
                  layoutId="el-ring"
                  className="absolute inset-0 rounded-2xl"
                  style={{ border: "2px solid #E4A84A" }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                />
              )}

              {/* Thumbnail PNG — icône de sélection uniquement */}
              <div className="relative h-12 w-12">
                <Image
                  src={el.thumbnail}
                  alt={el.label}
                  fill
                  className="object-contain"
                />
              </div>

              <span
                className="relative z-10 text-center text-xs leading-tight px-1"
                style={{ color: isSelected ? "#5C3D11" : "#9b7c4d" }}
              >
                {el.label}
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
}
