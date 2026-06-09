"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useAvatarStore } from "@/store/avatarStore";
import type { AvatarElement } from "@/lib/directus";
import AvatarPreview from "./AvatarPreview";
import CategoryNav from "./CategoryNav";
import ElementGrid from "./ElementGrid";

interface AvatarBuilderClientProps {
  elementsByCategory: Record<string, AvatarElement[]>;
  gender: "boy" | "girl";
}

export default function AvatarBuilderClient({ elementsByCategory, gender }: AvatarBuilderClientProps) {
  const { activeCategory, selection, setActiveCategory, setElement } = useAvatarStore();
  const [name, setName] = useState("");
  const svgRef = useRef<SVGSVGElement>(null);

  const visibleElements = elementsByCategory[activeCategory] ?? [];
  const selectedId = selection[activeCategory]?.id ?? null;

  function handleSelect(el: AvatarElement) {
    setElement(activeCategory, { id: el.id, svg_path: el.svg_path });
  }

  async function handleDownload() {
    const svg = svgRef.current;
    if (!svg) return;

    // Clone the SVG so we can inline images as base64
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const images = clone.querySelectorAll("image");

    await Promise.all(
      Array.from(images).map(async (img) => {
        const href = img.getAttribute("href") || img.getAttribute("xlink:href");
        if (!href) return;
        try {
          const res = await fetch(href);
          const blob = await res.blob();
          const base64 = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
          img.setAttribute("href", base64);
        } catch {
          // keep original href if fetch fails
        }
      })
    );

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(clone);
    const blob = new Blob([svgString], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    const filename = name.trim() ? `${name.trim()}.svg` : "personnage.svg";
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ backgroundColor: "#ffffff" }}>

      {/* ── Left sidebar — category icons ── */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center py-6 z-10"
        style={{
          width: 80,
          backgroundColor: "#FFCF6F",
          boxShadow: "2px 0 16px rgba(0,0,0,0.06)",
        }}
      >
        <CategoryNav active={activeCategory} onChange={setActiveCategory} />
      </motion.aside>

      {/* ── Center — avatar preview + name input ── */}
      <main className="flex flex-1 flex-col items-center justify-center gap-5">
        {/* Name input */}
        <motion.input
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nom du personnage"
          maxLength={32}
          className="text-center text-lg outline-none border-b-2 bg-transparent w-52"
          style={{
            borderColor: "#FFCF6F",
            color: "#5C3D11",
            fontFamily: "inherit",
          }}
        />
        <AvatarPreview gender={gender} selection={selection} svgRef={svgRef} />
      </main>

      {/* ── Right panel — element selection ── */}
      <motion.section
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col"
        style={{
          width: "42%",
          maxWidth: 560,
          margin: 16,
          borderRadius: 20,
          backgroundColor: "rgba(255, 241, 209, 0.72)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          border: "1px solid rgba(255,255,255,0.6)",
        }}
      >
        {/* Download button */}
        <div className="flex justify-end p-4">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-2xl px-5 py-2.5 text-sm font-medium"
            style={{
              backgroundColor: "rgba(255,207,111,0.7)",
              color: "#5C3D11",
              border: "1px solid rgba(228,168,74,0.4)",
            }}
            onClick={handleDownload}
          >
            Télécharger le personnage
          </motion.button>
        </div>

        {/* Element grid — scrollable */}
        <div className="flex-1 overflow-y-auto">
          <ElementGrid
            elements={visibleElements}
            selectedId={selectedId}
            categoryKey={activeCategory}
            onSelect={handleSelect}
          />
        </div>
      </motion.section>

    </div>
  );
}
