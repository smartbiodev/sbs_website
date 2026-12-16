"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { VIDEO_SECTION } from "@/data/home";

export function VideoBanner({
  data = VIDEO_SECTION,
}: {
  data?: typeof VIDEO_SECTION;
}) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlaying(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playing]);

  return (
    <section className="bg-white py-10 sm:py-14 lg:py-[72px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${data.title} video`}
          className="group relative block aspect-[1280/670] w-full cursor-pointer overflow-hidden rounded-[12px] bg-[#062218] shadow-xl focus:outline-none focus:ring-4 focus:ring-[#0052CC]/30 lg:h-[670px]"
        >
          <img
            src={data.thumbnail}
            alt={data.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </button>
      </div>

      {/* Interactive Video Modal */}
      {playing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={data.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setPlaying(false)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex aspect-video flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-emerald-950 p-8 text-center text-white">
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Video Preview
              </p>
              <h3 className="mt-2 max-w-lg text-xl font-bold sm:text-2xl">
                {data.title}
              </h3>
              <p className="mt-3 max-w-md text-xs text-slate-300 sm:text-sm">
                Replace <code className="rounded bg-white/10 px-1.5 py-0.5">VIDEO_SECTION.embedUrl</code>{" "}
                or drop your MP4 / YouTube link in <code className="rounded bg-white/10 px-1.5 py-0.5">src/data/home.ts</code> to play your live product video here.
              </p>
              <button
                type="button"
                onClick={() => setPlaying(false)}
                className="mt-6 rounded-md bg-white px-5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-200"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
