import Image from "next/image";

/**
 * Photo hero for subpages: shorter than the home page's, title and one line of text at the
 * bottom left over the shared shade. `imageClassName` sets the photo's focal point per page.
 * `photoClassName` can narrow the photo's box (it fills the hero by default), so that less of
 * a picture is cropped away on wide screens.
 */
export default function PageHero({
  src,
  alt,
  title,
  text,
  imageClassName = "",
  photoClassName = "",
  titleClassName = "max-w-[900px]",
}: {
  src: string;
  alt: string;
  title: React.ReactNode;
  text: React.ReactNode;
  imageClassName?: string;
  photoClassName?: string;
  titleClassName?: string;
}) {
  return (
    <section className="relative flex items-end overflow-hidden bg-[var(--ns-ink)] h-[60svh] min-h-[440px] max-h-[620px]">
      <div className={`absolute inset-0 ${photoClassName}`}>
        <Image src={src} alt={alt} fill priority unoptimized className={`object-cover ${imageClassName}`} />
      </div>
      <div className="absolute inset-0 ns-hero-shade" aria-hidden="true" />
      <div className="ns-container relative pb-12 lg:pb-20 text-white">
        <h1 className={`ns-display ${titleClassName}`}>{title}</h1>
        <p className="mt-5 lg:mt-6 max-w-[640px]">{text}</p>
      </div>
    </section>
  );
}
