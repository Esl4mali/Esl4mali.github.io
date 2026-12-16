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
  const touchStartX = useRef<number | null>(null);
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
  }, [index]);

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
              onClick={() => setZoomed((z) => !z)}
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
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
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
            onDoubleClick={() => setZoomed((z) => !z)}
            style={{
              transform: zoomed ? 'scale(1.8)' : 'scale(1)',
              cursor: zoomed ? 'zoom-out' : 'zoom-in',
            }}
            onClick={() => setZoomed((z) => !z)}
          />

          <button
            type="button"
            className="lb-arrow is-prev"
            disabled={index === 0}
            onClick={() => onChange(index - 1)}
            aria-label={l.prev[lang]}
          >
            <Icon name="arrowLeft" size={20} />
          </button>

          <button
            type="button"
            className="lb-arrow is-next"
            disabled={index === pieces.length - 1}
            onClick={() => onChange(index + 1)}
            aria-label={l.next[lang]}
          >
            <Icon name="arrowRight" size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
