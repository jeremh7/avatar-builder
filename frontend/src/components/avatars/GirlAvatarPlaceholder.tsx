import Image from "next/image";

export default function GirlAvatarPlaceholder() {
  return (
    <Image
      src="/avatars/girl.svg"
      alt="Avatar fille"
      width={240}
      height={280}
      className="w-full h-full object-contain"
      priority
    />
  );
}
