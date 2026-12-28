"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { IMAGES } from "@/lib/brand";

interface TransformationSliderProps {
  showModeToggle?: boolean;
}

export function TransformationSlider({
  showModeToggle = true,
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
    <div className="w-full space-y-4">
      {showModeToggle ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Transformation comparison view mode"
            className="inline-flex rounded-full border border-[#0B3D2E]/15 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "slider"}
              onClick={() => setViewMode("slider")}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                viewMode === "slider"
                  ? "bg-[#0B3D2E] text-white"
                  : "text-[#17251E]/75 hover:text-[#0B3D2E]"
              }`}
            >
              Interactive Slider
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "side-by-side"}
              onClick={() => setViewMode("side-by-side")}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                viewMode === "side-by-side"
                  ? "bg-[#0B3D2E] text-white"
                  : "text-[#17251E]/75 hover:text-[#0B3D2E]"
              }`}
            >
              Original Side-by-Side
            </button>
          </div>
          {viewMode === "slider" ? (
            <span className="text-xs font-medium text-[#17251E]/65">
              Drag handle or use slider below to compare
            </span>
          ) : null}
        </div>
      ) : null}

      {viewMode === "slider" ? (
        <div className="space-y-3">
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
            className="relative mx-auto aspect-[3/4] max-h-[540px] w-full max-w-md select-none overflow-hidden rounded-3xl border border-[#0B3D2E]/15 bg-[#073B2C] shadow-md touch-none cursor-ew-resize"
          >
            {/* After layer (full underlying image) */}
            <Image
              src={IMAGES.transformationAfter}
              alt="Client wellness transformation after coaching"
              fill
              sizes="(max-width: 768px) 100vw, 448px"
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
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover object-top pointer-events-none"
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-[#073B2C]/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
              Before
            </span>
            <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full bg-[#8CF665] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#073B2C] shadow-xs">
              After
            </span>

            {/* Divider line + handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#0B3D2E] text-[#8CF665] shadow-md">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-md px-1">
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
              className="w-full accent-[#0B3D2E] cursor-pointer"
            />
          </div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#0B3D2E]/15 bg-white shadow-md">
          <Image
            src={IMAGES.transformationOriginal}
            alt="Original side-by-side client before and after transformation photograph"
            width={1280}
            height={1280}
            className="h-auto w-full object-contain"
          />
        </div>
      )}

      <p className="text-center text-xs leading-relaxed text-[#17251E]/65">
        Individual results may vary. Results depend on various personal and lifestyle
        factors.
      </p>
    </div>
  );
}
