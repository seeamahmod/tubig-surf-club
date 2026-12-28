import { focus, photo, type PhotoName } from "../data/photos";

type Props = {
  name: PhotoName;
  alt: string;
  sizes: string;
  /** Tailwind classes, for example the object position of this frame */
  className?: string;
  priority?: boolean;
};

/** Fills its parent. The parent sets the size, radius and overflow. */
export function Photo({ name, alt, sizes, className = "", priority = false }: Props) {
  const p = photo(name);
  return (
    <img
      src={p.full}
      srcSet={p.width > 640 ? `${p.small} 640w, ${p.full} ${p.width}w` : undefined}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "auto" : "async"}
      fetchPriority={priority ? "high" : undefined}
      style={focus[name] ? { objectPosition: focus[name] } : undefined}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
}

/** A photo at its own proportions, so nothing is cut. */
export function WholePhoto({ name, alt, sizes, className = "", priority }: Props) {
  const { width, height } = photo(name);
  return (
    <div className={`relative overflow-hidden rounded-photo bg-mist ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <Photo name={name} alt={alt} sizes={sizes} priority={priority} />
    </div>
  );
}
