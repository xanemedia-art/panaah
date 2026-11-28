import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { GalleryItem } from '../data/retreatData';
import { attachDialogFallbacks, closeDialogWithAnimation } from '../utils/webModern';
import { ResponsiveImage } from './ResponsiveImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  selectedIndex: number | null;
  onSelectIndex: (idx: number | null) => void;
}

export function GalleryLightbox({
  items,
  selectedIndex,
  onSelectIndex,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    }
  }, [selectedIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const requestClose = () => {
      void closeDialogWithAnimation(dialog);
    };

    const detach = attachDialogFallbacks(dialog, requestClose);
    const onNativeClose = () => onSelectIndex(null);

    dialog.addEventListener('close', onNativeClose);
    return () => {
      detach();
      dialog.removeEventListener('close', onNativeClose);
    };
  }, [onSelectIndex]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  const showPrev = () => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex - 1 + items.length) % items.length);
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    onSelectIndex((selectedIndex + 1) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      className="luxury-dialog"
      aria-label={activeItem ? activeItem.alt : 'Gallery image preview'}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {activeItem && (
        <div className="lightbox-body">
          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close gallery preview"
            onClick={() => void closeDialogWithAnimation(dialogRef.current)}
          >
            <X size={18} />
          </button>

          <ResponsiveImage
            className="lightbox-img"
            src={activeItem.src}
            alt={activeItem.alt}
            priority
            sizes="(max-width: 980px) 92vw, 980px"
          />

          <div className="lightbox-bar">
            <div>
              <p className="lightbox-caption">{activeItem.caption}</p>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {activeItem.category} · {activeItem.locationTag}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {(selectedIndex ?? 0) + 1} / {items.length}
              </span>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="icon-square-btn"
                  aria-label="Previous photo"
                  onClick={showPrev}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-square-btn"
                  aria-label="Next photo"
                  onClick={showNext}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
