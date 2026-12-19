type DiagramProps = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

export const Diagram = ({ file, alt, width, height }: DiagramProps) => {
  const src = `/aiusage/${file}`;

  return (
    <figure className="my-8">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open full-size diagram: ${alt}`}
        className="block overflow-hidden rounded-xl border border-slate-700/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f47742]"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-2 text-xs text-slate-400 sm:hidden">
        Tap the diagram to view it at full size.
      </figcaption>
    </figure>
  );
};
