import Image from "next/image";

interface CarDetailGalleryProps {
  galleryImages: string[];
  mainImageUrl: string;
  remainingPhotoCount: number;
  title: string;
}

export function CarDetailGallery({
  galleryImages,
  mainImageUrl,
  remainingPhotoCount,
  title,
}: CarDetailGalleryProps) {
  const thumbnailImages = galleryImages.slice(0, 4);

  return (
    <div className="space-y-4 lg:col-span-7">
      <div className="aspect-[16/10] overflow-hidden rounded-[0.5rem] bg-surface-container-low">
        <Image
          alt={title}
          className="h-full w-full object-cover"
          height={900}
          src={mainImageUrl}
          width={1440}
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {thumbnailImages.map((imageUrl, index) => {
          const isOverlayTile = index === 3;

          return (
            <div
              key={`${imageUrl}-${index}`}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-[0.5rem] bg-surface-container-low transition-opacity hover:opacity-80"
            >
              <Image
                alt={`${title} gallery ${index + 1}`}
                className={`h-full w-full object-cover ${isOverlayTile ? "blur-[2px]" : ""}`}
                fill
                sizes="(min-width: 1024px) 12vw, 25vw"
                src={imageUrl}
              />
              {isOverlayTile ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/40 font-bold text-white transition-colors hover:bg-primary/50">
                  <span className="text-xl">+{remainingPhotoCount}</span>
                  <span className="font-label text-[10px] uppercase tracking-[0.2em]">More Photos</span>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}