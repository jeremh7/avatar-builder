import Image from "next/image";

export default function BoyAvatarPlaceholder() {
  return (
    <Image
      src="/avatars/boy.svg"
      alt="Avatar garçon"
      width={240}
      height={280}
      className="w-full h-full object-contain"
      priority
    />
  );
}
