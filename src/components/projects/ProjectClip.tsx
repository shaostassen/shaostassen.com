/**
 * The preview video itself: server markup, no client JS of its own. Hidden
 * until `ClipPreviews` (mounted once in the root layout) sets
 * `data-playing="true"` on hover or keyboard focus. Decorative and hidden from
 * assistive tech; the card's link is unchanged. `preload="none"` means the
 * browser fetches nothing until the first play.
 */
export function ProjectClip({ src }: { src: string }) {
  return (
    <video
      src={src}
      data-preview=""
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 data-[playing=true]:opacity-100"
    />
  );
}
