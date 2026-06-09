"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import BoyAvatarPlaceholder from "@/components/avatars/BoyAvatarPlaceholder";
import GirlAvatarPlaceholder from "@/components/avatars/GirlAvatarPlaceholder";

// ─── Animation variants ────────────────────────────────────────────────────────

const titleVariants = {
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.2 + i * 0.14,
      type: "spring" as const,
      stiffness: 280,
      damping: 22,
    },
  }),
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center gap-14 px-8 py-16 overflow-hidden"
      style={{ backgroundColor: "#FFCF6F" }}
    >
      {/* Soft radial glow behind content */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(255,241,209,0.55) 0%, transparent 70%)",
        }}
      />

      <motion.h1
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        className="relative text-4xl md:text-5xl tracking-wide text-black/75 text-center leading-tight"
      >
        Personnalise ton personnage
      </motion.h1>

      <div className="relative flex flex-col sm:flex-row gap-10 md:gap-20 items-center">
        {CARDS.map((card, i) => (
          <AvatarCard key={card.label} card={card} index={i} />
        ))}
      </div>
    </div>
  );
}

// ─── Card data ─────────────────────────────────────────────────────────────────

const CARDS = [
  {
    href: "/builder/boy",
    label: "Garçon",
    Avatar: BoyAvatarPlaceholder,
  },
  {
    href: "/builder/girl",
    label: "Fille",
    Avatar: GirlAvatarPlaceholder,
  },
] as const;

// ─── AvatarCard ────────────────────────────────────────────────────────────────

function AvatarCard({
  card,
  index,
}: {
  card: (typeof CARDS)[number];
  index: number;
}) {
  const { href, label, Avatar } = card;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{
        scale: 1.045,
        boxShadow: "0 24px 48px rgba(0,0,0,0.13)",
        transition: { type: "spring", stiffness: 400, damping: 22 },
      }}
      whileTap={{ scale: 0.97 }}
      style={{ borderRadius: 28, backgroundColor: "#FFF1D1" }}
      className="relative overflow-hidden cursor-pointer select-none"
    >
      {/* Inner shine on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 60%)",
          borderRadius: 28,
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      />

      <Link
        href={href}
        aria-label={`Créer un avatar ${label}`}
        className="flex flex-col items-center justify-end gap-4 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
        style={{ width: "clamp(240px, 28vw, 340px)", height: "clamp(280px, 30vw, 370px)", padding: "2rem 2rem 1.75rem" }}
      >
        {/* Avatar silhouette with float animation */}
        <motion.div
          className="flex-1 flex items-end justify-center w-full"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
        >
          <Avatar />
        </motion.div>

        {/* Label */}
        <span className="text-xl text-black/60 tracking-wide">{label}</span>
      </Link>
    </motion.div>
  );
}
