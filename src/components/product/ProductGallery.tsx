"use client";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { catalogueContent, type ProductImage } from "@/data/catalogue";
import { cn } from "@/lib/cn";

type ProductGalleryProps = {
  images: readonly ProductImage[];
  productName: string;
  className?: string;
};

type Size = { width: number; height: number };

const CLOSE_ANIMATION_MS = 180;

function formatCount(value: number) {
  return value.toString().padStart(2, "0");
}

/**
 * Gallery with a single visible photograph at a time, plus a full-screen
 * viewer built on the native modal dialog. The dialog supplies the focus trap,
 * top-layer rendering and Escape handling; this component adds scroll locking,
 * focus restoration, arrow-key navigation and an actual-size zoom that never
 * enlarges a photograph beyond the pixels the browser actually loaded.
 *
 * A 360-degree viewer is deliberately absent: it would require a genuine angle
 * sequence or 3D model, not repeated or synthetic images.
 */
export function ProductGallery({
  images,
  productName,
  className,
}: ProductGalleryProps) {
  const { galleryEmpty, galleryEmptyLabel, imageRoleLabels, viewer } =
    catalogueContent.product;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [naturalSize, setNaturalSize] = useState<Size | null>(null);
  const [zoomSize, setZoomSize] = useState<Size | null>(null);
  const [stageSize, setStageSize] = useState<Size | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const zoomButtonRef = useRef<HTMLButtonElement>(null);
  const zoomRegionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    [],
  );

  const selectImage = useCallback(
    (nextIndex: number) => {
      if (images.length === 0) return;
      setSelectedIndex(
        ((nextIndex % images.length) + images.length) % images.length,
      );
      setIsZoomed(false);
      setZoomSize(null);
      setNaturalSize(null);
      setIsLoaded(false);
    },
    [images.length],
  );

  useEffect(() => {
    if (!isViewerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isViewerOpen]);

  useEffect(() => {
    if (!isViewerOpen) return;
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () =>
      setStageSize({ width: stage.clientWidth, height: stage.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isViewerOpen]);

  useEffect(() => {
    if (!isViewerOpen || images.length < 2) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (
        event.target instanceof Element &&
        event.target.closest("[data-viewer-zoom]")
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        selectImage(selectedIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        selectImage(selectedIndex + 1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isViewerOpen, images.length, selectedIndex, selectImage]);

  useEffect(() => {
    if (!isZoomed) return;
    const region = zoomRegionRef.current;
    const frame = requestAnimationFrame(() => region?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isZoomed]);

  if (images.length === 0) {
    return (
      <div
        className={cn(
          "flex aspect-[4/5] flex-col justify-end rounded-xs border border-line bg-surface p-8 sm:p-10",
          className,
        )}
      >
        <p className="font-sans text-label uppercase text-ink-muted">
          {galleryEmptyLabel}
        </p>
        <p className="mt-3 max-w-[34ch] text-small text-ink-muted">
          {galleryEmpty}
        </p>
      </div>
    );
  }

  const index = Math.min(selectedIndex, images.length - 1);
  const current = images[index];
  const currentLabel = imageRoleLabels[current.role];
  const hasSelection = images.length > 1;

  const fitScale =
    naturalSize && stageSize
      ? Math.min(
          stageSize.width / naturalSize.width,
          stageSize.height / naturalSize.height,
        )
      : 0;
  const fitWidth = naturalSize ? naturalSize.width * fitScale : 0;
  const maxZoomWidth = naturalSize
    ? Math.min(naturalSize.width, fitWidth * 2)
    : 0;
  const canZoom = fitWidth > 0 && maxZoomWidth >= fitWidth * 1.15;

  function openViewer() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setIsZoomed(false);
    setZoomSize(null);
    setNaturalSize(null);
    setIsLoaded(false);
    if (!dialog.open) {
      dialog.showModal();
    }
    setIsViewerOpen(true);
  }

  function closeViewer() {
    const dialog = dialogRef.current;
    if (!dialog?.open || isClosing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      closeTimeoutRef.current = null;
      dialogRef.current?.close();
    }, CLOSE_ANIMATION_MS);
  }

  function handleViewerClose() {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsClosing(false);
    setIsViewerOpen(false);
    setIsZoomed(false);
    setZoomSize(null);
    requestAnimationFrame(() => openButtonRef.current?.focus());
  }

  function handleDialogKeyDown(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    const isInside =
      active instanceof Node && dialog.contains(active) && active !== dialog;

    if (event.shiftKey) {
      if (!isInside || active === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (!isInside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function toggleZoom() {
    if (isZoomed) {
      setIsZoomed(false);
      setZoomSize(null);
      requestAnimationFrame(() => zoomButtonRef.current?.focus());
      return;
    }
    if (!naturalSize || !stageSize) return;
    const width = Math.min(naturalSize.width, fitWidth * 2);
    if (width < fitWidth * 1.15) return;
    setZoomSize({
      width,
      height: Math.round((width * naturalSize.height) / naturalSize.width),
    });
    setIsZoomed(true);
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <button
        ref={openButtonRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={`${viewer.expandLabel}: ${currentLabel.toLowerCase()} of ${productName}`}
        onClick={openViewer}
        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-xs border border-line bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          quality={80}
          priority
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02] group-focus-visible:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
          style={{ objectPosition: current.focalPoint ?? "50% 50%" }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-xs border border-line-strong/80 bg-ivory/95 px-2.5 py-1.5 font-sans text-label uppercase text-charcoal backdrop-blur-sm transition-colors duration-150 group-hover:bg-ivory group-focus-visible:bg-ivory"
        >
          <Maximize2 className="size-3.5" />
          {viewer.expandLabel}
        </span>
      </button>

      <div className="flex items-baseline justify-between gap-4">
        <p className="font-sans text-label uppercase text-ink-muted">
          {currentLabel}
        </p>
        {hasSelection ? (
          <p className="font-sans text-label tabular-nums text-ink-muted">
            {formatCount(index + 1)} / {formatCount(images.length)}
          </p>
        ) : null}
      </div>

      <p aria-live="polite" className="sr-only">
        {!isViewerOpen && hasSelection
          ? `${currentLabel}, photograph ${index + 1} of ${images.length}`
          : null}
      </p>

      {hasSelection ? (
        <ul
          aria-label={`Photographs of ${productName}`}
          className="mt-1 flex flex-wrap gap-2 sm:gap-3"
        >
          {images.map((image, imageIndex) => {
            const isActive = imageIndex === index;
            const roleLabel = imageRoleLabels[image.role];

            return (
              <li
                key={`${image.src}-${imageIndex}`}
                className="min-w-14 max-w-20 flex-1 basis-0"
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectImage(imageIndex)}
                  className={cn(
                    "group relative block aspect-square w-full overflow-hidden rounded-xs border-2 transition-[border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal",
                    isActive
                      ? "border-walnut"
                      : "border-transparent hover:border-line-strong focus-visible:border-line-strong active:border-line-strong",
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="80px"
                    quality={75}
                    className={cn(
                      "object-cover transition-opacity duration-150",
                      isActive ? "opacity-100" : "opacity-80 group-hover:opacity-100 group-focus-visible:opacity-100",
                    )}
                    style={{ objectPosition: image.focalPoint ?? "50% 50%" }}
                  />
                  <span className="sr-only">
                    {`Show ${roleLabel.toLowerCase()}, photograph ${imageIndex + 1} of ${images.length}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-labelledby="product-viewer-title"
        data-closing={isClosing ? "" : undefined}
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onClose={handleViewerClose}
        onKeyDown={handleDialogKeyDown}
        className={cn(
          "product-viewer m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-charcoal p-0 text-ivory",
          isClosing && "pointer-events-none",
        )}
      >
        <h2 id="product-viewer-title" className="sr-only">
          {viewer.titlePrefix} {productName}
        </h2>

        {isViewerOpen ? (
          <div className="flex h-full flex-col">
            <header className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="flex flex-wrap items-baseline gap-x-3 font-sans text-label uppercase">
                <span className="text-ivory">{currentLabel}</span>
                {hasSelection ? (
                  <span className="tabular-nums text-ivory/60">
                    {formatCount(index + 1)} / {formatCount(images.length)}
                  </span>
                ) : null}
              </p>
              <div className="flex shrink-0 items-center gap-1">
                {canZoom || isZoomed ? (
                  <button
                    ref={zoomButtonRef}
                    type="button"
                    onClick={toggleZoom}
                    aria-pressed={isZoomed}
                    aria-label={isZoomed ? viewer.zoomOutLabel : viewer.zoomInLabel}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xs px-3 font-sans text-label uppercase text-ivory transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:bg-white/15"
                  >
                    {isZoomed ? (
                      <ZoomOut aria-hidden="true" className="size-4" />
                    ) : (
                      <ZoomIn aria-hidden="true" className="size-4" />
                    )}
                    <span className="hidden sm:inline">
                      {isZoomed ? viewer.zoomOutLabel : viewer.zoomInLabel}
                    </span>
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={closeViewer}
                  aria-label={viewer.closeLabel}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-xs text-ivory transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:bg-white/15"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </header>
            <div ref={stageRef} data-viewer-stage className="relative min-h-0 flex-1">
              {isZoomed && zoomSize ? (
                <div
                  ref={zoomRegionRef}
                  tabIndex={0}
                  role="region"
                  aria-label={`Zoomed ${currentLabel.toLowerCase()} of ${productName}, photograph ${index + 1} of ${images.length}`}
                  data-viewer-zoom
                  className="h-full w-full overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ivory"
                >
                  <div className="flex min-h-full w-full">
                    <Image
                      src={current.src}
                      alt={current.alt}
                      width={zoomSize.width}
                      height={zoomSize.height}
                      sizes={`${zoomSize.width}px`}
                      quality={80}
                      className="m-auto max-w-none"
                      style={{ width: zoomSize.width, height: zoomSize.height }}
                    />
                  </div>
                </div>
              ) : (
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  quality={80}
                  className={cn(
                    "object-contain transition-opacity duration-200 motion-reduce:transition-none",
                    isLoaded ? "opacity-100" : "opacity-0",
                  )}
                  style={{ objectPosition: current.focalPoint ?? "50% 50%" }}
                  onLoad={(event) => {
                    setIsLoaded(true);
                    setNaturalSize({
                      width: event.currentTarget.naturalWidth,
                      height: event.currentTarget.naturalHeight,
                    });
                  }}
                />
              )}
            </div>

            <p aria-live="polite" className="sr-only">
              {`${currentLabel}, photograph ${index + 1} of ${images.length}`}
            </p>

            {hasSelection ? (
              <footer className="border-t border-white/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
                <div className="overflow-x-auto pb-1">
                  <ul
                    aria-label={`Photographs of ${productName}`}
                    className="mx-auto flex w-max gap-2"
                  >
                    {images.map((image, imageIndex) => {
                      const isActive = imageIndex === index;

                      return (
                        <li key={`${image.src}-${imageIndex}`} className="shrink-0">
                          <button
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => selectImage(imageIndex)}
                            className={cn(
                              "group relative block size-11 overflow-hidden rounded-xs border-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory sm:size-12",
                              isActive
                                ? "border-ivory"
                                : "border-white/25 hover:border-white/60 active:border-white/60",
                            )}
                          >
                            <Image
                              src={image.src}
                              alt=""
                              fill
                              sizes="80px"
                              quality={75}
                              className={cn(
                                "object-cover transition-opacity duration-150",
                                isActive ? "opacity-100" : "opacity-70 group-hover:opacity-100 group-focus-visible:opacity-100",
                              )}
                              style={{
                                objectPosition: image.focalPoint ?? "50% 50%",
                              }}
                            />
                            <span className="sr-only">
                              {`Show ${imageRoleLabels[image.role].toLowerCase()}, photograph ${imageIndex + 1} of ${images.length}`}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => selectImage(index - 1)}
                    aria-label={viewer.previousLabel}
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-xs border border-white/20 text-ivory transition-colors duration-150 hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:border-white/40 active:bg-white/10"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectImage(index + 1)}
                    aria-label={viewer.nextLabel}
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-xs border border-white/20 text-ivory transition-colors duration-150 hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory active:border-white/40 active:bg-white/10"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>

                <p className="mt-2 hidden text-center font-sans text-label uppercase text-ivory/50 sm:block">
                  {viewer.hint}
                </p>
              </footer>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
