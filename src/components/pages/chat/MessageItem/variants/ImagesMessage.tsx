export default function ImagesMessage({ files, variant }: { files: any[]; variant: "own" | "other" }) {
  const items = files || [];
  const count = items.length;
  const gridCols = count === 1 ? "grid-cols-1" : "grid-cols-2";

  return (
    <div className={`mt-1 grid ${gridCols} gap-2`}>
      {items.map((f, idx) => {
        const isSingle = count === 1;
        // Sử dụng aspect ratio responsive thay vì height cố định
        const aspectClass = isSingle ? "aspect-[4/3]" : "aspect-square";
        const alt = f.originalname || f.filename || `image-${idx + 1}`;
        const src = f.metadata?.thumbnail || f.url;
        return (
          <a
            key={f._id}
            href={f.url}
            target="_blank"
            rel="noreferrer"
            className={`group relative block overflow-hidden rounded ${isSingle ? "rounded-xl" : "rounded-md"} bg-neutral-200 text-neutral-900`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className={`${aspectClass} max-h-[300px] w-full object-cover ${isSingle ? "" : "max-h-[150px]"}`}
            />
            <div className="pointer-events-none absolute inset-0 hidden items-end bg-black/0 p-2 text-[11px] text-white transition group-hover:flex group-hover:bg-black/30">
              <span className="line-clamp-1 opacity-90">{alt}</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
