"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, type RefObject } from "react";
import type { SelectedElement } from "@/store/avatarStore";
import type { Category } from "./CategoryNav";

// ─── Avatar coordinate reference (viewBox 0 0 91.27 154.76) ──────────────────
//
//  Head ellipse:  x = 0 → 91  |  y = 0 → 110
//  Face center:   x ≈ 45.6    |  y ≈ 55
//  Neck starts:   y ≈ 110
//  Shoulders:     y ≈ 124
//
//  Typical face landmark ratios (cartoon, eyes high):
//    hairline  y ≈ 5
//    eyes      y ≈ 36-52    width ≈ 58% of face = 53 u   center x ≈ 19
//    nose      y ≈ 52-68    width ≈ 25% of face = 23 u   center x ≈ 34
//    mouth     y ≈ 70-82    width ≈ 38% of face = 35 u   center x ≈ 28
//    chin      y ≈ 100-110
//
//  SVG overflow="visible" + wrapper clip keeps elements from leaking into UI.
//
//  Each element image is placed as a <image> in this coordinate space.
//  preserveAspectRatio:
//    hair → xMidYMin meet  (align to top of box, scale down to fit)
//    rest → xMidYMid meet  (centered)

interface LayerCfg {
  x: number; y: number; w: number; h: number;
  ar: string;
}

const LAYER_CONFIG: Record<Category, LayerCfg> = {
  //              x      y      w     h     preserveAspectRatio
  hair:        { x: -4,  y: -18, w: 99,  h: 110, ar: "xMidYMin meet" },
  eyes:        { x: 19,  y: 34,  w: 53,  h: 17,  ar: "xMidYMid meet" },
  nose:        { x: 34,  y: 50,  w: 23,  h: 18,  ar: "xMidYMid meet" },
  mouth:       { x: 28,  y: 68,  w: 35,  h: 16,  ar: "xMidYMid meet" },
  facial_hair: { x: 25,  y: 84,  w: 41,  h: 22,  ar: "xMidYMid meet" },
};

const LAYER_ORDER: Category[] = ["hair", "eyes", "nose", "mouth", "facial_hair"];

interface AvatarPreviewProps {
  gender: "boy" | "girl";
  selection: Partial<Record<string, SelectedElement>>;
  svgRef?: RefObject<SVGSVGElement | null>;
}

export default function AvatarPreview({ gender, selection, svgRef }: AvatarPreviewProps) {
  const controls = useAnimationControls();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    controls.start({
      scale: [1, 1.05, 0.97, 1.02, 1],
      transition: { duration: 0.38, ease: "easeOut" },
    });
  }, [selection, controls]);

  // Display size keeps exact viewBox ratio (91.27 / 154.76 = 0.5897)
  const W = 240;
  const H = Math.round(W / (91.27 / 154.76));

  return (
    <motion.div
      animate={controls}
      className="select-none drop-shadow-xl"
      style={{ width: W, height: H, overflow: "visible" }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 91.27 154.76"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        width={W}
        height={H}
        overflow="visible"
        aria-label="Avatar preview"
      >
        {/* Base avatar (boy or girl silhouette) */}
        <image
          href={`/avatars/${gender}.svg`}
          x="0" y="0"
          width="91.27" height="154.76"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Feature layers — rendered from back to front */}
        {LAYER_ORDER.map((category) => {
          const el = selection[category];
          if (!el?.svg_path) return null;
          const { x, y, w, h, ar } = LAYER_CONFIG[category];
          return (
            <image
              key={`${category}-${el.id}`}
              href={el.svg_path}
              x={x} y={y}
              width={w} height={h}
              preserveAspectRatio={ar}
            />
          );
        })}
      </svg>
    </motion.div>
  );
}
