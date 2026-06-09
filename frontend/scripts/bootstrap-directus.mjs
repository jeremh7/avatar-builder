/**
 * Bootstrap Directus — creates avatar_elements and avatar_presets collections.
 *
 * Usage:
 *   1. Make sure Directus is running (docker compose up -d)
 *   2. Set DIRECTUS_URL and DIRECTUS_ADMIN_EMAIL + DIRECTUS_ADMIN_PASSWORD
 *      OR provide a DIRECTUS_ADMIN_TOKEN directly.
 *   3. Run: node scripts/bootstrap-directus.mjs
 */

import { createDirectus, rest, staticToken, authentication, createCollection, createField, createItem } from "@directus/sdk";

// ─── Config ───────────────────────────────────────────────────────────────────

const DIRECTUS_URL = process.env.DIRECTUS_URL ?? "http://localhost:8055";
const ADMIN_EMAIL = process.env.DIRECTUS_ADMIN_EMAIL ?? "admin@avatar.dev";
const ADMIN_PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD ?? "admin1234";

// ─── Client ───────────────────────────────────────────────────────────────────

const client = createDirectus(DIRECTUS_URL)
  .with(rest())
  .with(authentication("json"));

async function login() {
  await client.login({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
  console.log("✅ Logged in to Directus");
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function safeCreateCollection(payload) {
  try {
    await client.request(createCollection(payload));
    console.log(`  ✅ Collection "${payload.collection}" created`);
  } catch (e) {
    if (e?.errors?.[0]?.extensions?.code === "RECORD_NOT_UNIQUE") {
      console.log(`  ⏭️  Collection "${payload.collection}" already exists — skipped`);
    } else {
      throw e;
    }
  }
}

async function safeCreateField(collection, payload) {
  try {
    await client.request(createField(collection, payload));
    console.log(`    + field "${payload.field}"`);
  } catch (e) {
    if (e?.errors?.[0]?.extensions?.code === "RECORD_NOT_UNIQUE") {
      console.log(`    ⏭️  field "${payload.field}" already exists`);
    } else {
      throw e;
    }
  }
}

// ─── Collections ──────────────────────────────────────────────────────────────

async function createAvatarElementsCollection() {
  console.log("\n📦 avatar_elements");

  await safeCreateCollection({
    collection: "avatar_elements",
    meta: {
      icon: "face",
      note: "Atomic SVG pieces composing an avatar (hair, eyes, mouth…)",
      sort_field: "sort",
    },
    schema: { name: "avatar_elements" },
  });

  const fields = [
    {
      field: "status",
      type: "string",
      meta: { interface: "select-dropdown", options: { choices: ["published", "draft", "archived"] }, display: "labels", required: true },
      schema: { default_value: "published" },
    },
    {
      field: "sort",
      type: "integer",
      meta: { interface: "input", hidden: true },
      schema: {},
    },
    {
      field: "category",
      type: "string",
      meta: {
        interface: "select-dropdown",
        required: true,
        options: {
          choices: [
            { text: "Hair", value: "hair" },
            { text: "Eyes", value: "eyes" },
            { text: "Nose", value: "nose" },
            { text: "Mouth", value: "mouth" },
            { text: "Facial Hair", value: "facial_hair" },
          ],
        },
      },
      schema: {},
    },
    {
      field: "label",
      type: "string",
      meta: { interface: "input", required: true, note: "Display name shown in the UI" },
      schema: {},
    },
    {
      field: "thumbnail",
      type: "string",
      meta: { interface: "input", note: "Chemin PNG affiché dans la grille de sélection. Ex: /elements/hair-01.png" },
      schema: {},
    },
    {
      field: "svg_path",
      type: "text",
      meta: { interface: "input-multiline", note: "Calque appliqué sur l'avatar (SVG path ou chemin fichier)" },
      schema: {},
    },
  ];

  for (const field of fields) {
    await safeCreateField("avatar_elements", field);
  }
}

async function createAvatarPresetsCollection() {
  console.log("\n📦 avatar_presets");

  await safeCreateCollection({
    collection: "avatar_presets",
    meta: {
      icon: "person",
      note: "Saved avatar configurations (full element selections)",
    },
    schema: { name: "avatar_presets" },
  });

  const fields = [
    {
      field: "status",
      type: "string",
      meta: { interface: "select-dropdown", options: { choices: ["published", "draft", "archived"] }, display: "labels", required: true },
      schema: { default_value: "published" },
    },
    {
      field: "name",
      type: "string",
      meta: { interface: "input", required: true, note: "Preset name (e.g. 'Default Male')" },
      schema: {},
    },
    {
      field: "configuration",
      type: "json",
      meta: {
        interface: "input-code",
        note: "JSON map: { category: element_id }. E.g. { \"hair\": \"uuid\", \"eyes\": \"uuid\" }",
        options: { language: "json" },
      },
      schema: {},
    },
  ];

  for (const field of fields) {
    await safeCreateField("avatar_presets", field);
  }
}

// ─── Seed data ─────────────────────────────────────────────────────────────────

async function seedSampleElements() {
  console.log("\n🌱 Seeding sample avatar_elements…");

  const samples = [
    { category: "hair", label: "Short Straight", svg_path: "M10 5 Q30 0 50 5 L50 20 Q30 15 10 20 Z", status: "published" },
    { category: "hair", label: "Long Wavy", svg_path: "M8 5 Q30 -5 52 5 L55 35 Q30 25 5 35 Z", status: "published" },
    { category: "eyes", label: "Round", svg_path: "M15 30 A5 5 0 1 0 25 30 A5 5 0 1 0 15 30 M35 30 A5 5 0 1 0 45 30 A5 5 0 1 0 35 30", status: "published" },
    { category: "eyes", label: "Almond", svg_path: "M13 30 Q20 25 27 30 Q20 35 13 30 M33 30 Q40 25 47 30 Q40 35 33 30", status: "published" },
    { category: "mouth", label: "Smile", svg_path: "M20 45 Q30 55 40 45", status: "published" },
    { category: "mouth", label: "Neutral", svg_path: "M20 48 L40 48", status: "published" },
  ];

  for (const item of samples) {
    try {
      await client.request(createItem("avatar_elements", item));
      console.log(`  ✅ "${item.label}" (${item.category})`);
    } catch (e) {
      console.log(`  ⚠️  Could not insert "${item.label}":`, e?.errors?.[0]?.message ?? e.message);
    }
  }
}

// ─── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`🚀 Bootstrapping Directus at ${DIRECTUS_URL}\n`);

  await login();
  await createAvatarElementsCollection();
  await createAvatarPresetsCollection();
  await seedSampleElements();

  console.log("\n🎉 Done! Open http://localhost:8055/admin to verify.\n");
}

main().catch((err) => {
  console.error("\n❌ Bootstrap failed:", err);
  process.exit(1);
});
