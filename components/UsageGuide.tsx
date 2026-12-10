"use client";

import Link from "next/link";
import { useRef } from "react";
import { LuArrowRight, LuCompass, LuX } from "react-icons/lu";
import { chapters, usageGuide } from "@/lib/content";

export default function UsageGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-modal="true"
        className="fixed top-1/2 left-0 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-r-2xl border-[1.5px] border-l-0 border-ink bg-amber-400 px-2 py-3 font-bold shadow-[1px_2px_0_1px_var(--color-ink)] transition-[padding] duration-300 ease-spring hover:pr-3.5 sm:py-4"
      >
        <LuCompass className="nudge" size={20} aria-hidden />
        <span className="[writing-mode:vertical-rl] rotate-180 text-sm">
          Panduan
        </span>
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
      </dialog>
    </>
  );
}
