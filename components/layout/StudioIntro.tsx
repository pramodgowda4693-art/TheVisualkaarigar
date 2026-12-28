"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

export function StudioIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  function play() {
    dialog.current?.showModal();
    video.current?.play().catch(() => { /* Native controls remain available. */ });
  }
  return <>
    <button type="button" className="studio-button" onClick={play} aria-haspopup="dialog" aria-label="Play studio intro">
      <Play size={17} fill="currentColor" aria-hidden="true"/><span>Play studio intro</span>
    </button>
    <dialog className="studio-media-dialog intro-film" ref={dialog} aria-label="Studio introduction" onClose={() => {
      if (video.current) {
        video.current.pause();
        video.current.currentTime = 0;
      }
    }}>
      <button className="studio-icon-button studio-media-dialog__close" type="button" onClick={() => dialog.current?.close()} aria-label="Close studio intro"><X size={22}/></button>
      <video ref={video} controls playsInline muted preload="none" poster="/media/studio-intro-poster.webp" src="/media/studio-intro-web.mp4" />
    </dialog>
  </>;
}
