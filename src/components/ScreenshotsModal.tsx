"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ScreenshotsModalProps {
  isOpen: boolean;
  onClose: () => void;
  screenshots: string[];
  projectTitle: string;
}

export default function ScreenshotsModal({
  isOpen,
  onClose,
  screenshots,
  projectTitle,
}: ScreenshotsModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => setIsAutoPlaying(true), 0);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const autoScroll = (time: number) => {
      if (isAutoPlaying && scrollRef.current) {
        const deltaTime = time - lastTime;
        if (deltaTime > 16) {
          scrollRef.current.scrollLeft += 1.5;
          lastTime = time;

          if (
            scrollRef.current.scrollLeft >=
            scrollRef.current.scrollWidth / 2
          ) {
            scrollRef.current.scrollLeft = 0;
          }
        }
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    if (isOpen) {
      animationFrameId = requestAnimationFrame(autoScroll);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isOpen, isAutoPlaying]);

  if (!isOpen) return null;

  const duplicatedScreenshots = [...screenshots, ...screenshots];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] flex flex-col bg-surface"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 bg-surface-container border-b border-outline">
            <div className="flex items-center gap-4">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {projectTitle}{" "}
                <span className="font-label text-xs font-medium text-secondary ml-2">
                  Screenshots
                </span>
              </h3>

              <button
                type="button"
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="px-3 py-1.5 flex items-center gap-1.5 bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary rounded-full transition-colors text-xs font-medium cursor-pointer"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> Play
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshots gallery"
              className="p-2 rounded-lg bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Gallery */}
          <div className="flex-1 flex items-center relative overflow-hidden group bg-surface-container-low">
            <button
              type="button"
              aria-label="Scroll screenshots left"
              onClick={(e) => {
                e.stopPropagation();
                setIsAutoPlaying(false);
                if (scrollRef.current) {
                  scrollRef.current.scrollBy({
                    left: -window.innerWidth * 0.6,
                    behavior: "smooth",
                  });
                }
              }}
              className="absolute left-3 md:left-5 z-50 p-3 bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary rounded-full shadow-md transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              aria-label="Scroll screenshots right"
              onClick={(e) => {
                e.stopPropagation();
                setIsAutoPlaying(false);
                if (scrollRef.current) {
                  scrollRef.current.scrollBy({
                    left: window.innerWidth * 0.6,
                    behavior: "smooth",
                  });
                }
              }}
              className="absolute right-3 md:right-5 z-50 p-3 bg-surface border border-outline text-on-surface hover:border-primary hover:text-primary rounded-full shadow-md transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              ref={scrollRef}
              className={`flex gap-6 px-8 w-full overflow-x-auto no-scrollbar py-6 ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              onPointerDown={(e) => {
                setIsAutoPlaying(false);
                setIsDragging(true);
                if (scrollRef.current) {
                  setStartX(e.pageX - scrollRef.current.offsetLeft);
                  setScrollLeft(scrollRef.current.scrollLeft);
                }
              }}
              onPointerMove={(e) => {
                if (!isDragging || !scrollRef.current) return;
                e.preventDefault();
                const x = e.pageX - scrollRef.current.offsetLeft;
                const walk = (x - startX) * 2;
                scrollRef.current.scrollLeft = scrollLeft - walk;
              }}
              onPointerUp={() => {
                setIsDragging(false);
                setIsAutoPlaying(true);
              }}
              onPointerLeave={() => {
                setIsDragging(false);
                setIsAutoPlaying(true);
              }}
            >
              {duplicatedScreenshots.map((src, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[85vw] md:w-[70vw] lg:w-[60vw] aspect-video rounded-xl overflow-hidden border border-outline bg-surface shadow-sm"
                >
                  <img
                    src={src}
                    alt={`${projectTitle} screenshot ${index + 1}`}
                    className="w-full h-full object-contain bg-surface-container-low"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-outline bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-body text-xs text-on-surface-variant">
              {isAutoPlaying
                ? "Auto-scrolling gallery. Click and drag an image to pause."
                : "Paused. Release to resume scrolling."}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-primary text-on-primary font-body text-sm font-medium rounded-lg hover:bg-secondary transition-colors cursor-pointer"
            >
              Close Gallery
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
