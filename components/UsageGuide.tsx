"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuCompass, LuX } from "react-icons/lu";
import { chapters, USAGE_GUIDE, usageGuide } from "@/lib/content";
import { Container } from "./Shared";

type DockPosition = "side" | "bottom";

export default function UsageGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dockPosition, setDockPosition] = useState<DockPosition>("side");
  const [dragY, setDragY] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const drag = useRef({ startY: 0, active: false, moved: false });
  const close = () => dialog.current?.close();
  const open = () => dialog.current?.showModal();

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { startY: e.clientY, active: true, moved: false };
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const currentDrag = drag.current;
      if (!currentDrag.active) return;

      if (!currentDrag.moved) {
        if (Math.abs(e.clientY - currentDrag.startY) < 6) return;
        currentDrag.moved = true;
        setIsDragging(true);
      }

      setDragY(Math.max(24, Math.min(window.innerHeight - 24, e.clientY)));
    };

    const onUp = (e: PointerEvent) => {
      const currentDrag = drag.current;
      if (!currentDrag.active) return;
      currentDrag.active = false;

      if (currentDrag.moved) {
        const verticalPosition = e.clientY / window.innerHeight;
        setDockPosition(verticalPosition > 0.75 ? "bottom" : "side");
        setDragY(null);
        setIsDragging(false);
        window.setTimeout(() => {
          currentDrag.moved = false;
        }, 0);
      }
    };

    const onCancel = () => {
      drag.current.active = false;
      drag.current.moved = false;
      setDragY(null);
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  const onClickCapture = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!drag.current.moved) return;
    e.preventDefault();
    e.stopPropagation();
    drag.current.moved = false;
  };

  const positionClass =
    dragY !== null
      ? "fixed left-0 z-[60] -translate-y-1/2"
      : dockPosition === "side"
        ? "fixed top-1/2 left-0 z-[60] -translate-y-1/2"
        : "fixed bottom-5 left-5 z-[60]";
  const buttonClass =
    dockPosition === "side"
      ? "flex flex-col items-center gap-2 rounded-r-2xl border-[1.5px] border-l-0 border-ink bg-amber-400 px-2 py-3 font-bold shadow-[1px_2px_0_1px_var(--color-ink)] transition-transform duration-300 sm:py-4"
      : "grid size-12 place-items-center rounded-full border-[1.5px] border-ink bg-amber-400 text-ink shadow-[1px_1px_0_var(--color-ink)] transition-transform duration-300";

  return (
    <>
      <button
        type="button"
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onClick={open}
        onDragStart={(e) => e.preventDefault()}
        aria-label={dockPosition === "side" ? undefined : "Buka panduan"}
        aria-haspopup="dialog"
        title={isDragging ? "" : "Tarik untuk memindahkan tombol panduan"}
        style={dragY !== null ? { top: dragY } : undefined}
        className={`${positionClass} ${buttonClass} touch-none select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        <LuCompass className="nudge" size={20} aria-hidden />
        {dockPosition === "side" && (
          <span className="[writing-mode:vertical-rl] rotate-180 text-sm">
            Panduan
          </span>
        )}
      </button>

      <dialog
        ref={dialog}
        dir="rtl"
        aria-labelledby="panduan-title"
        aria-modal="true"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="guide-drawer fixed inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-[min(28rem,100%)] max-w-none overflow-y-auto border-l-[1.5px] border-ink bg-cream p-0 text-ink backdrop:bg-ink/50"
      >
        <div dir="ltr" className="flex min-h-full flex-col">
          <div className="sticky top-0 z-12 flex items-center justify-between gap-4 border-b-[1.5px] border-ink bg-butter px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border-[1.5px] border-ink bg-white">
                <LuCompass size={18} />
              </span>
              <div className="leading-tight">
                <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase">
                  Cara memakai website
                </p>
                <h2 id="panduan-title" className="text-xl font-extrabold">
                  Panduan Penggunaan
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup panduan"
              className="grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-white hover:bg-cream"
            >
              <LuX size={18} />
            </button>
          </div>

          <ol className="relative grid gap-5 px-6 py-6">
            <span
              className="absolute top-8 bottom-8 left-10.25 border-l-2 border-dashed border-ink/30"
              aria-hidden
            />
            {usageGuide.map((g, i) => (
              <li key={g.title} className="relative flex gap-4">
                <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-white font-display font-extrabold">
                  {i + 1}
                </span>
                <div className="pt-1.5 text-sm">
                  <p className="font-bold">{g.title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{g.desc}</p>
                  {g.parts && (
                    <ul className="mt-3 grid gap-2">
                      {chapters.map((c) => (
                        <li key={c.no}>
                          <Link
                            href={c.href}
                            onClick={close}
                            className={`tone-${c.tone} group flex items-center gap-3 rounded-xl border-[1.5px] border-ink px-3 py-2 text-[0.8rem] font-semibold transition-transform hover:-translate-y-0.5`}
                          >
                            <span className="font-display text-xs font-extrabold">
                              {c.no}
                            </span>
                            <span className="flex-1">{c.title}</span>
                            <LuArrowRight
                              size={14}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-auto border-t-[1.5px] border-ink px-6 py-5">
            <Link
              href="/"
              onClick={close}
              className="btn btn-dark w-full justify-center"
            >
              Mulai dari Beranda <LuArrowRight />
            </Link>
          </div>
        </div>
        <div className="border-t-[1.5px] border-ink bg-butter">
          <p className="px-6 py-2.5 text-center text-[10px] leading-relaxed">
            {USAGE_GUIDE}
          </p>
        </div>
      </dialog>
    </>
  );
}
