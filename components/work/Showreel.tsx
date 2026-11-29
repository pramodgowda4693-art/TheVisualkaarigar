"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

export function Showreel({
  media, showUnavailable = false,
}: {
  media: { src: string; poster?: string } | null;
  showUnavailable?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  if (!media) {
    return showUnavailable ? (
      <span className="studio-reel studio-reel--unavailable">
        <span><Play size={15} aria-hidden="true" /></span>
        Showreel coming soon
      </span>
    ) : null;
  }

  return (
    <>
      <button ref={trigger} className="studio-reel" type="button" onClick={() => dialog.current?.showModal()}>
        <span><Play size={15} aria-hidden="true" /></span> Watch showreel
      </button>
      <dialog className="studio-media-dialog" ref={dialog} aria-label="TVK showreel" onClose={() => {
        video.current?.pause();
        trigger.current?.focus();
      }}>
        <button type="button" className="studio-icon-button studio-media-dialog__close" aria-label="Close showreel" onClick={() => dialog.current?.close()}>
          <X size={23} aria-hidden="true" />
        </button>
        <video ref={video} src={media.src} poster={media.poster} controls preload="none" playsInline />
      </dialog>
    </>
  );
}
