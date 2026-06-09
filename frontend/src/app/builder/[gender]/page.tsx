import AvatarBuilderClient from "@/components/avatar-builder/AvatarBuilderClient";
import type { AvatarElement } from "@/lib/directus";
import rawElements from "@/data/elements.json";

export function generateStaticParams() {
  return [{ gender: "boy" }, { gender: "girl" }];
}

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ gender: string }>;
}) {
  const { gender } = await params;
  const resolvedGender = gender === "girl" ? "girl" : "boy";

  const elementsByCategory = (rawElements as AvatarElement[]).reduce<
    Record<string, AvatarElement[]>
  >((acc, el) => {
    (acc[el.category] ??= []).push(el);
    return acc;
  }, {});

  return (
    <AvatarBuilderClient
      elementsByCategory={elementsByCategory}
      gender={resolvedGender}
    />
  );
}
