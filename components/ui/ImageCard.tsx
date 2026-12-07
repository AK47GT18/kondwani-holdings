import Image from "next/image";

interface ImageCardProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}

export function ImageCard({
  src,
  alt,
  caption,
  className = "",
  priority = false,
}: ImageCardProps) {
  return (
    <figure
      className={`group relative min-h-[260px] overflow-hidden rounded-2xl bg-purple-tint ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-purple-deep/85 via-purple-deep/40 to-transparent p-4 pt-10 text-xs font-medium text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
