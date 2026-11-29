"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import type { MediaAsset } from "@/content/projects";

export function ProjectGallery({ photos }: { photos: MediaAsset[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(18);
  const [open, setOpen] = useState(false);
  const photo = photos[selected];

  const move = (direction: number) => {
    setSelected((index) => (index + direction + photos.length) % photos.length);
  };

  const onKey = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };

  const onSwipe = (event: TouchEvent) => {
    const start = touch.current;
    const end = event.changedTouches[0];
    touch.current = null;
    if (!start || !end) return;
    const x = end.clientX - start.x;
    if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(end.clientY - start.y)) move(x < 0 ? 1 : -1);
  };

  return (
    <section className="studio-section studio-photo-essay" aria-label="Project photography">
      <div className="site-shell studio-photo-essay__grid">
        {photos.slice(0, visible).map((item, index) => (
          <button key={item.id} type="button" className="case-photo" aria-label={`View photo — ${item.alt}`} onClick={(event) => {
            opener.current = event.currentTarget;
            setSelected(index);
            setOpen(true);
            dialog.current?.showModal();
          }}>
            <Image src={item.src.startsWith('/media/projects/') ? `/media/thumbs/${item.src.split('/').slice(-2).join('--')}` : item.src} alt={item.alt} width={item.width ?? 1440} height={item.height ?? 960} sizes="(max-width: 720px) 100vw, 33vw" />
            <span aria-hidden="true"><ZoomIn size={18} /></span>
          </button>
        ))}
      </div>
      {visible < photos.length && <div className="gallery-more"><p>Showing {Math.min(visible, photos.length)} of {photos.length} photographs</p><button className="studio-button studio-button--outline" type="button" onClick={() => setVisible(count => count + 18)}>Load more photographs</button></div>}
      <dialog
        className="studio-media-dialog case-lightbox"
        ref={dialog}
        aria-label="Project photo gallery"
        onKeyDown={onKey}
        onClose={() => {
          setOpen(false);
          opener.current?.focus();
        }}
      >
        <button type="button" className="studio-icon-button studio-media-dialog__close" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
          <X size={23} aria-hidden="true" />
        </button>
        {open && (
          <>
            <div className="case-lightbox__image" onTouchStart={(event) => {
              const point = event.touches[0];
              if (point) touch.current = { x: point.clientX, y: point.clientY };
            }} onTouchEnd={onSwipe}>
              <Image src={photo.src} alt="" fill sizes="95vw" />
            </div>
            <div className="case-lightbox__controls">
              <button type="button" className="studio-icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
              <p aria-live="polite">{photo.alt} <span>{selected + 1} / {photos.length}</span></p>
              <button type="button" className="studio-icon-button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
