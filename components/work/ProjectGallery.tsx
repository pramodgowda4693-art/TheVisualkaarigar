"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ResponsivePhoto } from "@/components/media/ResponsivePhoto";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import type { MediaAsset } from "@/content/projects";
import { imagePosition } from "@/lib/media";

type GalleryPhoto = MediaAsset & {
  feature?: { slug: string; title: string; rows: number };
};

export function ProjectGallery({ photos, initialCount = 18, embedded = false }: { photos: GalleryPhoto[]; initialCount?: number; embedded?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(initialCount);
  const [open, setOpen] = useState(false);
  const [photoState, setPhotoState] = useState<"loading" | "ready" | "error">("loading");
  const photo = photos[selected];
  const wall = !!photos[0]?.feature;

  useEffect(() => {
    if (!open || photoState !== "ready" || photos.length < 2) return;
    const adjacent = new Set([(selected + 1) % photos.length, (selected + photos.length - 1) % photos.length]);
    adjacent.forEach(index => {
      const image = new window.Image();
      image.fetchPriority = "low";
      image.src = photos[index].src;
    });
  }, [open, photoState, photos, selected]);

  const move = (direction: number) => {
    if (photos.length < 2) return;
    setPhotoState("loading");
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
    <section className={`${embedded ? "embedded-photo-essay" : "studio-section"} studio-photo-essay`} aria-label="Photography viewer">
      <div className={wall ? "photo-wall" : "site-shell studio-photo-essay__grid"}>
        {photos.slice(0, visible).map((item, index) => (
          <button key={item.id} type="button" className="case-photo"
            style={item.feature && { gridRowEnd: `span ${item.feature.rows}` }}
            data-wide={!wall && (item.width ?? 0) > (item.height ?? 0) || undefined} aria-label={`View photo — ${item.alt}`} onClick={(event) => {
            opener.current = event.currentTarget;
            setSelected(index);
            setPhotoState("loading");
            setOpen(true);
            dialog.current?.showModal();
          }}>
            <ResponsivePhoto src={item.src} alt={item.alt} width={item.width ?? 1440} height={item.height ?? 960}
              sizes={wall ? "(max-width: 600px) 46vw, (max-width: 1023px) 32vw, (max-width: 1320px) 15vw, 200px" :
                (item.width ?? 0) > (item.height ?? 0) ? "(max-width: 700px) 92vw, (max-width: 1300px) 46vw, 592px" : "(max-width: 700px) 46vw, (max-width: 1300px) 23vw, 288px"}
              style={{ objectPosition: imagePosition(item) }} />
            {item.feature && <strong aria-hidden="true">{item.feature.title}</strong>}
            <span aria-hidden="true"><ZoomIn size={18} /></span>
          </button>
        ))}
      </div>
      {visible < photos.length && <div className="gallery-more"><p role="status">Showing {Math.min(visible, photos.length)} of {photos.length} photographs</p><button className="studio-button studio-button--outline" type="button" onClick={() => setVisible(count => count + initialCount)}>Load more photographs</button></div>}
      <dialog
        className="studio-media-dialog case-lightbox"
        ref={dialog}
        aria-label="Project photo gallery"
        onKeyDown={onKey}
        onClose={() => {
          setOpen(false);
          touch.current = null;
          opener.current?.focus({ preventScroll: true });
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
            }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={onSwipe}>
              {photoState !== "error" && <ResponsivePhoto key={photo.id} src={photo.src} alt="" fill sizes={`min(90vw, ${Math.round((photo.width ?? 1440) / (photo.height ?? 960) * 75)}vh)`} loading="eager"
                className={photoState === "ready" ? "studio-lightbox-photo-ready" : undefined}
                onLoad={() => setPhotoState("ready")} onError={() => setPhotoState("error")} />}
              {photoState !== "ready" && <p className="case-lightbox__status" role="status">
                {photoState === "error" ? "This photograph couldn’t load. You can move to another frame or close the gallery." : "Loading photograph…"}
              </p>}
            </div>
            <div className="case-lightbox__controls">
              <button type="button" className="studio-icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
              <p aria-live="polite">
                {photo.alt}
                <span>{selected + 1} / {photos.length}</span>
                {photo.feature && <Link href={`/work/${photo.feature.slug}`} className="studio-text-link" aria-label={`View project · ${photo.feature.title}`}>
                  View project ↗
                </Link>}
              </p>
              <button type="button" className="studio-icon-button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
