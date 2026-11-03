"use client";

import { useEffect } from "react";

/**
 * Plays a card's preview loop while a pointer is over the card or keyboard
 * focus is on it, and stops it the moment either leaves. Mounted once, in the
 * root layout, with delegated listeners — not one component per card. The
 * card grid is already a client tree, so a hydrated component on each of a
 * dozen cards was real main-thread cost on the page with the least headroom.
 *
 * The `<video data-preview>` elements are plain server markup
 * (`ProjectClip`); this only flips their `data-playing` and calls play().
 *
 * It does nothing for people who asked for reduced motion, or on devices with
 * no hover (touch). `preload="none"` on the video means nothing is fetched
 * until the first play, so a card that is never hovered costs no bytes.
 */
export function ClipPreviews() {
  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    );

    const videoOf = (target: EventTarget | null) =>
      target instanceof Element
        ? (target
            .closest("a")
            ?.querySelector<HTMLVideoElement>("video[data-preview]") ?? null)
        : null;

    function start(video: HTMLVideoElement) {
      if (!allowed.matches) return;
      video.currentTime = 0;
      video
        .play()
        .then(() => {
          video.dataset.playing = "true";
        })
        .catch(() => {
          /* refused, or the codec is missing: the cover simply stays */
        });
    }
    function stop(video: HTMLVideoElement) {
      video.pause();
      video.dataset.playing = "false";
    }

    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const video = videoOf(e.target);
      // Moving between children of the same card is not entering it.
      if (video && videoOf(e.relatedTarget) !== video) start(video);
    };
    const out = (e: PointerEvent) => {
      const video = videoOf(e.target);
      if (video && videoOf(e.relatedTarget) !== video) stop(video);
    };
    const focusIn = (e: FocusEvent) => {
      const video = videoOf(e.target);
      // :focus-visible is keyboard focus; a mouse click is covered by hover.
      if (video && (e.target as Element).matches(":focus-visible"))
        start(video);
    };
    const focusOut = (e: FocusEvent) => {
      const video = videoOf(e.target);
      if (video) stop(video);
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("focusin", focusIn);
    document.addEventListener("focusout", focusOut);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("focusin", focusIn);
      document.removeEventListener("focusout", focusOut);
    };
  }, []);

  return null;
}
