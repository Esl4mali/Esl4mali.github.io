import { useEffect, useRef, useState } from 'react';
import type { MediaPiece } from '../data/projects';
import { SITE_COPY, type Lang } from '../i18n/content';
import { Icon } from './Icons';

interface LightboxProps {
  pieces: MediaPiece[];
  index: number;
  projectTitle: string;
  lang: Lang;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  pieces,
  index,
  projectTitle,
  lang,
  onClose,
  onChange,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const l = SITE_COPY.lightbox;
  const current = pieces[index];

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (!dlg.open) dlg.showModal();
    return () => {
      if (dlg.open) dlg.close();
    };
  }, []);

  useEffect(() => {
    setZoomed(false);
    setOffset({ x: 0, y: 0 });
  }, [index]);

  const toggleZoom = () => {
    setZoomed((z) => {
      if (z) setOffset({ x: 0, y: 0 });
      return !z;
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = lang === 'ar' ? index - 1 : index + 1;
        if (next >= 0 && next < pieces.length) onChange(next);
      }
      if (e.key === 'ArrowLeft') {
        const prev = lang === 'ar' ? index + 1 : index - 1;
        if (prev >= 0 && prev < pieces.length) onChange(prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, lang, pieces.length, onChange, onClose]);

  if (!current) return null;

  return (
    <dialog
      ref={dialogRef}
      className="lb-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="lb-shell">
        <div className="lb-topbar">
          <div className="lb-title">
            <strong>{projectTitle}</strong>
            <span>
              {current.caption[lang]} · {index + 1} / {pieces.length}
            </span>
          </div>

          <div className="lb-controls">
            <button
              type="button"
              className="lb-btn"
              onClick={toggleZoom}
              aria-label={zoomed ? l.zoomReset[lang] : l.zoomIn[lang]}
            >
              <Icon name="zoomIn" size={16} />
              <span style={{ marginInlineStart: 6 }}>{zoomed ? '1×' : '1.8×'}</span>
            </button>

            <button
              type="button"
              className="lb-btn"
              onClick={onClose}
              aria-label={l.close[lang]}
            >
              <Icon name="close" size={17} />
            </button>
          </div>
        </div>

        <div
          className="lb-stage"
          onTouchStart={(e) => {
            if (zoomed) return;
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (zoomed || touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) < 40) return;
            const delta = (dx < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1);
            const next = index + delta;
            if (next >= 0 && next < pieces.length) onChange(next);
          }}
        >
          <img
            src={current.src}
            alt={current.caption[lang]}
            draggable={false}
            style={{
              transform: `translate3d(${zoomed ? offset.x : 0}px, ${zoomed ? offset.y : 0}px, 0) scale(${zoomed ? 1.8 : 1})`,
              cursor: zoomed ? 'grab' : 'zoom-in',
              touchAction: zoomed ? 'none' : 'pan-y',
              transition: dragRef.current ? 'none' : 'transform 0.25s var(--ease-out)',
            }}
            onPointerDown={(e) => {
              if (!zoomed) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                x: e.clientX,
                y: e.clientY,
                origX: offset.x,
                origY: offset.y,
                moved: false,
              };
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              if (!zoomed || !d) return;
              const dx = e.clientX - d.x;
              const dy = e.clientY - d.y;
              if (Math.hypot(dx, dy) >= 6) d.moved = true;
              const clamp = (v: number) => Math.max(-320, Math.min(320, v));
              setOffset({ x: clamp(d.origX + dx), y: clamp(d.origY + dy) });
            }}
            onPointerUp={() => {
              if (dragRef.current?.moved) {
                suppressClickRef.current = true;
              }
              dragRef.current = null;
            }}
            onClick={() => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false;
                return;
              }
              toggleZoom();
            }}
          />

          <button
            type="button"
            className="lb-arrow is-prev"
            disabled={index === 0}
            onClick={() => onChange(index - 1)}
            aria-label={l.prev[lang]}
          >
            <Icon name={lang === 'ar' ? 'arrowRight' : 'arrowLeft'} size={20} />
          </button>

          <button
            type="button"
            className="lb-arrow is-next"
            disabled={index === pieces.length - 1}
            onClick={() => onChange(index + 1)}
            aria-label={l.next[lang]}
          >
            <Icon name={lang === 'ar' ? 'arrowLeft' : 'arrowRight'} size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
