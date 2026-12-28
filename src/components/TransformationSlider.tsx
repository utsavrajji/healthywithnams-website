"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { IMAGES } from "@/lib/brand";

interface TransformationSliderProps {
  showModeToggle?: boolean;
  compactMobile?: boolean;
}

export function TransformationSlider({
  showModeToggle = true,
  compactMobile = false,
}: TransformationSliderProps) {
  const [position, setPosition] = useState(50);
  const [viewMode, setViewMode] = useState<"slider" | "side-by-side">("slider");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    setPosition(clamped);
  }, []);

  return (
    <div className="w-full space-y-2.5 sm:space-y-4">
      {showModeToggle ? (
        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
          <div
            role="tablist"
            aria-label="Transformation comparison view mode"
            className="inline-flex w-full sm:w-auto justify-center rounded-full border border-[#0B3D2E]/15 bg-white p-0.5 sm:p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "slider"}
              onClick={() => setViewMode("slider")}
              className={`hwn-btn-interactive flex-1 sm:flex-initial min-h-[30px] sm:min-h-[38px] rounded-full px-2 sm:px-4 py-1 text-[9.5px] sm:text-sm font-medium active:scale-95 whitespace-nowrap ${
                viewMode === "slider"
                  ? "bg-[#0B3D2E] text-white"
                  : "bg-white text-[#17251E]/80 hover:text-[#0B3D2E]"
              }`}
            >
              Slider
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "side-by-side"}
              onClick={() => setViewMode("side-by-side")}
              className={`hwn-btn-interactive flex-1 sm:flex-initial min-h-[30px] sm:min-h-[38px] rounded-full px-2 sm:px-4 py-1 text-[9.5px] sm:text-sm font-medium active:scale-95 whitespace-nowrap ${
                viewMode === "side-by-side"
                  ? "bg-[#0B3D2E] text-white"
                  : "bg-white text-[#17251E]/80 hover:text-[#0B3D2E]"
              }`}
            >
              Side-by-Side
            </button>
          </div>
          {viewMode === "slider" && !compactMobile ? (
            <span className="text-center text-xs font-medium text-[#17251E]/65">
              Drag image or slide control below
            </span>
          ) : null}
        </div>
      ) : null}

      {viewMode === "slider" ? (
        <div className="space-y-2 sm:space-y-3">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative mx-auto aspect-[3/4] max-h-[320px] sm:max-h-[540px] w-full max-w-md select-none overflow-hidden rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-[#073B2C] shadow-md touch-none cursor-ew-resize"
          >
            {/* After layer (full underlying image) */}
            <Image
              src={IMAGES.transformationAfter}
              alt="Client wellness transformation after coaching"
              fill
              sizes="(max-width: 768px) 48vw, 448px"
              className="object-cover object-top pointer-events-none"
            />

            {/* Before layer (clipped by slider position) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src={IMAGES.transformationBefore}
                alt="Client wellness transformation before coaching"
                fill
                sizes="(max-width: 768px) 48vw, 448px"
                className="object-cover object-top pointer-events-none"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-2 top-2 sm:left-3.5 sm:top-3.5 rounded-full bg-[#073B2C]/85 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
              Before
            </span>
            <span className="pointer-events-none absolute right-2 top-2 sm:right-3.5 sm:top-3.5 rounded-full bg-[#8CF665] px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-xs font-semibold uppercase tracking-wider text-[#073B2C] shadow-xs">
              After
            </span>

            {/* Divider line + handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-white bg-[#0B3D2E] text-[#8CF665] shadow-md transition-transform duration-150">
                <MoveHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-md px-0.5 sm:px-1">
            <label htmlFor="transformation-range" className="sr-only">
              Compare Before and After transformation
            </label>
            <input
              id="transformation-range"
              type="range"
              min={4}
              max={96}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              className="h-5 sm:h-6 w-full accent-[#0B3D2E] cursor-pointer"
            />
          </div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl sm:rounded-3xl border border-[#0B3D2E]/15 bg-white shadow-md">
          <Image
            src={IMAGES.transformationOriginal}
            alt="Original side-by-side client before and after transformation photograph"
            width={1280}
            height={1280}
            className="h-auto w-full object-contain"
          />
        </div>
      )}

      <p className="text-center text-[9.5px] sm:text-xs leading-relaxed text-[#17251E]/65">
        Individual results may vary. Results depend on various personal and lifestyle
        factors.
      </p>
    </div>
  );
}
