import Image from "next/image";

interface BrandMarkProps {
  className?: string;
  title?: string;
}

export default function BrandMark({ className = "", title }: BrandMarkProps) {
  return (
    <Image
      src="/brand/ahmed-alhebshi-ai-mark-v2.png"
      alt={title ?? ""}
      width={512}
      height={512}
      className={`rounded-[10px] object-cover ${className}`}
      priority
    />
  );
}