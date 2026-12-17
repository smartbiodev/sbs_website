"use client";

import { usePathname } from "next/navigation";
import { Linkedin } from "lucide-react";
import { FOOTER_DATA, SITE_CONFIG } from "@/data/home";

export function Footer({
  data = FOOTER_DATA,
  brandName = SITE_CONFIG.brandName,
}: {
  data?: typeof FOOTER_DATA;
  brandName?: string;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-black text-slate-300">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-[80px] lg:py-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* Brand Logo Column */}
          <div className="shrink-0">
            <a
              href="/"
              className="inline-flex items-center text-white"
              aria-label={brandName}
            >
              <img
                src="/images/logo-footer.png"
                alt={brandName}
                width={136}
                height={37}
                className="h-9 w-auto object-contain"
              />
            </a>
          </div>

          {/* 3 Link Columns (W: 692 Hug, H: 199 Hug, Gap: 60) */}
          <div className="grid grid-cols-2 gap-8 sm:flex sm:flex-wrap sm:items-start sm:gap-10 lg:gap-[60px]">
            {data.columns.map((col) => (
              <div key={col.heading}>
                <ul className="space-y-[24px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-normal text-slate-200 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Icons Column */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-opacity hover:opacity-75"
            >
              <Linkedin className="h-4 w-4 fill-white" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-75"
            >
              <img src="/images/social-x.png" alt="X" className="h-4 w-4 object-contain" />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-75"
            >
              <img src="/images/social-youtube.png" alt="YouTube" className="h-4 w-4 object-contain" />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-75"
            >
              <img src="/images/social-facebook.png" alt="Facebook" className="h-4 w-4 object-contain" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full transition-opacity hover:opacity-75"
            >
              <img src="/images/social-instagram.png" alt="Instagram" className="h-4 w-4 object-contain" />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
