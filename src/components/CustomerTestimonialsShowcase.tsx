"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  ImageIcon,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  CUSTOMER_RESULT_PHOTOS,
  CUSTOMER_VIDEO_STORIES,
} from "@/lib/brand";

interface CustomerTestimonialsShowcaseProps {
  mode?: "preview" | "full";
  theme?: "light" | "dark";
}

export function CustomerTestimonialsShowcase({
  mode = "full",
  theme = "light",
}: CustomerTestimonialsShowcaseProps) {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [isPaused, setIsPaused] = useState(false);
  const [photoLayout, setPhotoLayout] = useState<"marquee" | "grid">("marquee");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isDark = theme === "dark";
  // Always include all 10 client transformation photos in the live scrolling strip
  const allPhotos = CUSTOMER_RESULT_PHOTOS;
  const visibleVideos =
    mode === "preview"
      ? CUSTOMER_VIDEO_STORIES.slice(0, 3)
      : CUSTOMER_VIDEO_STORIES;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % allPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + allPhotos.length) % allPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, allPhotos.length]);

  const showPhotos = filter === "all" || filter === "photos";
  const showVideos = filter === "all" || filter === "videos";

  const renderPhotoCard = (
    photo: (typeof allPhotos)[number],
    idx: number,
    keyPrefix: string,
    isMarquee: boolean
  ) => (
    <button
      key={`${keyPrefix}-${photo.id}`}
      type="button"
      onClick={() => setLightboxIdx(idx)}
      className={`group shrink-0 overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8CF665] ${
        isMarquee ? "w-[175px] sm:w-[245px]" : "w-full"
      } ${
        isDark
          ? "hwn-card-shadow-dark border-white/15 bg-[#0B3D2E]"
          : "hwn-card-shadow border-[#0B3D2E]/15 bg-white"
      }`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-white">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 640px) 175px, 245px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#073B2C]/85 text-white opacity-90 shadow-xs backdrop-blur-xs transition-transform group-hover:scale-110">
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
      <div className="p-2.5 sm:p-3.5">
        <p
          className={`truncate font-sans text-xs sm:text-sm font-semibold leading-snug ${
            isDark ? "text-white" : "text-[#17251E]"
          }`}
        >
          {photo.title}
        </p>
        <p
          className={`mt-0.5 truncate font-sans text-[10px] sm:text-xs font-medium leading-snug ${
            isDark ? "text-[#F8F7F1]/80" : "text-[#17251E]/75"
          }`}
        >
          {photo.subtitle}
        </p>
      </div>
    </button>
  );

  return (
    <div className="space-y-8 sm:space-y-12">
      {mode === "full" ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`hwn-btn-interactive min-h-[38px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium ${
              filter === "all"
                ? "bg-[#0B3D2E] text-white"
                : "border border-[#0B3D2E]/20 bg-white text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
            }`}
          >
            All Results &amp; Videos ({allPhotos.length + CUSTOMER_VIDEO_STORIES.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("photos")}
            className={`hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium ${
              filter === "photos"
                ? "bg-[#0B3D2E] text-white"
                : "border border-[#0B3D2E]/20 bg-white text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Transformation Photos ({allPhotos.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter("videos")}
            className={`hwn-btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium ${
              filter === "videos"
                ? "bg-[#0B3D2E] text-white"
                : "border border-[#0B3D2E]/20 bg-white text-[#0B3D2E] hover:bg-[#0B3D2E]/5"
            }`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Video Testimonials ({CUSTOMER_VIDEO_STORIES.length})</span>
          </button>
        </div>
      ) : null}

      {/* LIVE SCROLLING CLIENT TRANSFORMATION RESULTS MARQUEE */}
      {showPhotos ? (
        <div className="space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3
                className={`font-serif text-base sm:text-2xl font-semibold ${
                  isDark ? "text-white" : "text-[#0B3D2E]"
                }`}
              >
                Client Transformation Results
              </h3>
              <p
                className={`text-[10px] sm:text-xs ${
                  isDark ? "text-[#F8F7F1]/70" : "text-[#17251E]/65"
                }`}
              >
                Live showcase of {allPhotos.length} transformations — hover to pause
                or tap any card to zoom
              </p>
            </div>

            <div className="flex items-center gap-2">
              {photoLayout === "marquee" ? (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Resume scrolling" : "Pause scrolling"}
                  className={`hwn-btn-interactive inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-[10.5px] sm:text-xs font-medium ${
                    isDark
                      ? "border-white/25 bg-[#0B3D2E] text-white hover:bg-white/10"
                      : "border-[#0B3D2E]/20 bg-white text-[#0B3D2E] hover:bg-[#F8F7F1]"
                  }`}
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3 text-[#8CF665]" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3 text-[#C8A44D]" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              ) : null}

              {mode === "full" ? (
                <button
                  type="button"
                  onClick={() =>
                    setPhotoLayout((prev) =>
                      prev === "marquee" ? "grid" : "marquee"
                    )
                  }
                  className="hwn-btn-interactive inline-flex min-h-[34px] items-center rounded-full border border-[#0B3D2E]/20 bg-white px-3 py-1 text-[10.5px] sm:text-xs font-medium text-[#0B3D2E] hover:bg-[#F8F7F1]"
                >
                  {photoLayout === "marquee" ? "View Grid" : "Live Scroll"}
                </button>
              ) : null}
            </div>
          </div>

          {photoLayout === "marquee" ? (
            <div className="hwn-marquee-group relative overflow-hidden py-2">
              {/* Soft Left & Right Edge Fades */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-16 bg-gradient-to-r ${
                  isDark
                    ? "from-[#073B2C] to-transparent"
                    : "from-white to-transparent"
                }`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-16 bg-gradient-to-l ${
                  isDark
                    ? "from-[#073B2C] to-transparent"
                    : "from-white to-transparent"
                }`}
              />

              <div
                className={`hwn-marquee-track ${
                  isPaused || prefersReducedMotion ? "is-paused" : ""
                }`}
              >
                <div className="flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5">
                  {allPhotos.map((photo, idx) =>
                    renderPhotoCard(photo, idx, "set1", true)
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="flex shrink-0 gap-3 pr-3 sm:gap-5 sm:pr-5"
                >
                  {allPhotos.map((photo, idx) =>
                    renderPhotoCard(photo, idx, "set2", true)
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
              {allPhotos.map((photo, idx) =>
                renderPhotoCard(photo, idx, "grid", false)
              )}
            </div>
          )}
        </div>
      ) : null}

      {/* VIDEO TESTIMONIALS GRID */}
      {showVideos ? (
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h3
              className={`font-serif text-base sm:text-2xl font-semibold ${
                isDark ? "text-white" : "text-[#0B3D2E]"
              }`}
            >
              Client Video Testimonials
            </h3>
            <span
              className={`text-[10px] sm:text-xs font-medium ${
                isDark ? "text-[#8CF665]" : "text-[#C8A44D]"
              }`}
            >
              {visibleVideos.length} Real Video Stories
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {visibleVideos.map((video) => (
              <article
                key={video.id}
                className={`overflow-hidden rounded-2xl border flex flex-col justify-between ${
                  isDark
                    ? "hwn-card-shadow-dark border-white/15 bg-[#0B3D2E]"
                    : "hwn-card-shadow border-[#0B3D2E]/15 bg-white"
                }`}
              >
                <div className="relative aspect-[9/14] max-h-[380px] w-full bg-black">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                    aria-label={`${video.name} — ${video.role} video testimonial`}
                  />
                </div>
                <div className="p-4 sm:p-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4
                      className={`font-serif text-base sm:text-lg font-semibold ${
                        isDark ? "text-white" : "text-[#0B3D2E]"
                      }`}
                    >
                      {video.name}
                    </h4>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        isDark
                          ? "bg-[#8CF665]/20 text-[#8CF665]"
                          : "bg-[#0B3D2E]/8 text-[#0B3D2E]"
                      }`}
                    >
                      {video.role}
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-[#F8F7F1]/80" : "text-[#17251E]/75"
                    }`}
                  >
                    {video.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <p
        className={`text-center text-[10.5px] sm:text-xs leading-relaxed ${
          isDark ? "text-[#F8F7F1]/70" : "text-[#17251E]/65"
        }`}
      >
        These results are not typical. Individual results vary based on personal
        consistency, lifestyle, and health factors. Wellness coaching does not
        diagnose, treat, or cure any disease or medical condition.
      </p>

      {/* LIGHTBOX MODAL FOR PHOTO ZOOM */}
      <AnimatePresence>
        {lightboxIdx !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged client transformation photo"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#073B2C]/85 p-3 sm:p-6 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo preview"
                className="hwn-btn-interactive absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B3D2E]/15 bg-white text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-square w-full bg-[#F8F7F1]">
                <Image
                  src={allPhotos[lightboxIdx].src}
                  alt={allPhotos[lightboxIdx].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#0B3D2E]/10 bg-white px-4 py-3.5 sm:px-6">
                <div>
                  <p className="font-sans text-sm sm:text-base font-semibold text-[#17251E]">
                    {allPhotos[lightboxIdx].title}
                  </p>
                  <p className="font-sans text-xs font-medium text-[#17251E]/75">
                    {allPhotos[lightboxIdx].subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + allPhotos.length) % allPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="hwn-btn-interactive inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % allPhotos.length)
                    }
                    aria-label="Next photo"
                    className="hwn-btn-interactive inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B3D2E]/20 bg-[#F8F7F1] text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
