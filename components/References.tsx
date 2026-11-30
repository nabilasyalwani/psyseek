"use client";

import Image from "next/image";
import { useState } from "react";
import { LuExternalLink, LuLibrary } from "react-icons/lu";
import { references, type Reference } from "@/lib/content";
import { Container } from "./Shared";

function shortCite(r: Reference) {
  const parts = r.authors.replace("& ", "").split(", ");
  const count = Math.round(parts.length / 2);
  const name =
    count === 1
      ? parts[0]
      : count === 2
        ? `${parts[0]} & ${parts[2]}`
        : `${parts[0]} dkk.`;
  return `${name} (${r.year})`;
}

export default function References() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby="referensi-title"
      className="border-t-[1.5px] border-ink bg-white py-12"
    >
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Referensi materi</p>
            <h2
              id="referensi-title"
              className="mt-2 text-2xl leading-[1.05] font-extrabold sm:text-3xl"
            >
              Bacaan di balik materi ini.
            </h2>
          </div>
        </div>

        <ul className="mt-7 flex flex-col gap-2 md:h-72 md:flex-row">
          {references.map((r, i) => {
            const on = i === active;
            const label = shortCite(r);
            return (
              <li
                key={r.cover}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setActive(i)
                }
                className={`relative overflow-hidden rounded-2xl border-[1.5px] border-ink bg-ink transition-all duration-500 ease-out md:min-w-0 md:basis-0 ${
                  on
                    ? "h-56 shadow-[4px_4px_0_var(--color-orange)] sm:h-52 md:h-auto md:grow-[7]"
                    : "h-12 md:h-auto md:grow"
                }`}
              >
                <Image
                  src={`/illustrations/${r.cover}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className={`object-cover transition-all duration-500 ${
                    on
                      ? "scale-110 opacity-25 blur-sm"
                      : "opacity-60 grayscale-[40%]"
                  }`}
                />

                {/* Collapsed strip */}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={on}
                  aria-controls={`ref-${i}`}
                  className={`absolute inset-0 flex items-center gap-3 bg-linear-to-r from-ink/90 to-ink/30 px-5 text-left text-sm font-bold text-white transition-opacity duration-300 md:flex-col-reverse md:justify-start md:bg-linear-to-t md:px-0 md:py-4 ${
                    on ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] border-white/70 font-display text-xs">
                    {i + 1}
                  </span>
                  <span className="truncate md:[writing-mode:vertical-rl] md:rotate-180">
                    {label}
                  </span>
                </button>

                {/* Expanded card */}
                <div
                  id={`ref-${i}`}
                  inert={!on}
                  className={`absolute inset-0 flex items-center gap-4 p-4 text-white transition-opacity duration-500 sm:gap-5 sm:p-5 ${
                    on ? "opacity-100 delay-200" : "opacity-0"
                  }`}
                >
                  <div className="relative aspect-[7/10] w-20 shrink-0 overflow-hidden rounded-md border-[1.5px] border-white shadow-[4px_4px_0_var(--color-orange)] sm:w-28 lg:w-32">
                    <Image
                      src={`/illustrations/${r.cover}.webp`}
                      alt={`Sampul: ${r.title}`}
                      fill
                      sizes="8rem"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 text-xs sm:text-[0.8rem]">
                    <span className="chip text-ink!">
                      {String(i + 1).padStart(2, "0")} · {r.year}
                    </span>
                    <p className="mt-2.5 line-clamp-3 font-display text-sm leading-snug font-extrabold sm:text-base">
                      {r.title}
                    </p>
                    <p className="mt-2 line-clamp-2 text-white/75">
                      {r.authors} ({r.year}).
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-white/75 italic">
                      {r.source}
                    </p>
                    {r.doi && (
                      <a
                        href={`https://doi.org/${r.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-orange mt-3 max-w-full px-3! py-1.5! text-[0.7rem]!"
                      >
                        <LuExternalLink size={12} className="shrink-0" />
                        <span className="truncate">doi.org/{r.doi}</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
