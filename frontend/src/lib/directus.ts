import {
  createDirectus,
  rest,
  staticToken,
  authentication,
} from "@directus/sdk";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AvatarElement {
  id: string;
  category: string;
  label: string;
  thumbnail: string;  // chemin PNG affiché dans la grille ex: /elements/hair-01.png
  svg_path: string;   // calque appliqué sur l'avatar
  sort: number;
  status: "published" | "draft" | "archived";
}

export interface AvatarPreset {
  id: string;
  name: string;
  configuration: Record<string, string>; // { hair: "elem-id", eyes: "elem-id", ... }
  status: "published" | "draft" | "archived";
}

export interface DirectusSchema {
  avatar_elements: AvatarElement[];
  avatar_presets: AvatarPreset[];
}

// ─── Public client (Server Components, no credentials) ───────────────────────

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL ?? "http://localhost:8055";

export const directus = createDirectus<DirectusSchema>(DIRECTUS_URL).with(rest());

// ─── Admin client (Server-side only: scripts, Server Actions, Route Handlers) ─

export function createAdminClient() {
  const token = process.env.DIRECTUS_ADMIN_TOKEN;
  if (!token) throw new Error("DIRECTUS_ADMIN_TOKEN is not set");
  return createDirectus<DirectusSchema>(DIRECTUS_URL)
    .with(rest())
    .with(staticToken(token));
}
