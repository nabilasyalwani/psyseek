"use client";

import { useState, type FormEvent } from "react";
import {
  LuCircleAlert,
  LuCircleCheck,
  LuLoaderCircle,
  LuLock,
  LuSend,
} from "react-icons/lu";

const ENDPOINT = process.env.NEXT_PUBLIC_QUESTION_ENDPOINT ?? "";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border-[1.5px] border-ink bg-white px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted/60 focus:shadow-[3px_3px_0_var(--color-ink)]";

export default function QuestionForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [length, setLength] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: new URLSearchParams(
          new FormData(form) as unknown as Record<string, string>,
        ),
      });
      const data = (await res.json()) as { ok?: boolean };
      if (!data.ok) throw new Error("rejected");
      form.reset();
      setLength(0);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="fade-up flex flex-col items-start gap-4 rounded-3xl border-[1.5px] border-ink bg-mint p-7 shadow-[6px_6px_0_var(--color-ink)]">
        <span className="grid size-12 place-items-center rounded-full border-[1.5px] border-ink bg-white">
          <LuCircleCheck size={24} />
        </span>
        <div>
          <p className="font-display text-2xl font-extrabold">
            Pertanyaanmu sudah terkirim!
          </p>
          <p className="mt-2 text-sm text-muted">
            Terima kasih sudah berani bertanya. Kami akan menghubungimu lewat
            nomor yang kamu tulis.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-light"
        >
          Kirim pertanyaan lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 rounded-3xl border-[1.5px] border-ink bg-white p-6 shadow-[6px_6px_0_var(--color-ink)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Nama
          <input
            name="nama"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Nama atau nama panggilan"
            className={field}
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Nomor yang dapat dihubungi
          <input
            name="kontak"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            pattern="\+?[0-9][0-9\s\-]{7,18}"
            title="Gunakan angka saja, contoh 081234567890"
            placeholder="08xx xxxx xxxx (WhatsApp)"
            className={field}
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold">
        <span className="flex items-baseline justify-between">
          Pertanyaan
          <span className="text-xs font-normal text-muted">{length}/1000</span>
        </span>
        <textarea
          name="pertanyaan"
          required
          rows={5}
          maxLength={1000}
          onChange={(e) => setLength(e.target.value.length)}
          placeholder="Tulis apa saja yang ingin kamu tanyakan…"
          className={`${field} resize-y`}
        />
      </label>

      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <label className="flex items-start gap-3 text-xs text-muted">
        <input
          type="checkbox"
          required
          className="mt-0.5 size-4 shrink-0 accent-ink"
        />
        Aku setuju nama, nomor, dan pertanyaanku disimpan hanya untuk keperluan
        menjawab pertanyaan ini.
      </label>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border-[1.5px] border-ink bg-pink px-4 py-3 text-sm"
        >
          <LuCircleAlert size={18} className="mt-0.5 shrink-0" />
          Maaf, pertanyaanmu belum terkirim. Cek koneksi internetmu lalu coba
          lagi, ya.
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-muted">
          <LuLock size={14} className="shrink-0" />
          Datamu tidak ditampilkan di website ini.
        </p>
        <button
          type="submit"
          disabled={status === "sending" || !ENDPOINT}
          className="btn btn-dark justify-center"
        >
          {status === "sending" ? (
            <>
              <LuLoaderCircle className="animate-spin" /> Mengirim…
            </>
          ) : (
            <>
              Kirim pertanyaan <LuSend />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
