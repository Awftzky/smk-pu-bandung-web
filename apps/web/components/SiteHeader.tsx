"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SchoolLogo } from "./SchoolLogo";

const links = [
  ["Beranda", "/"],
  ["Profil", "/profil"],
  ["Akademik", "/akademik"],
  ["Kesiswaan", "/kesiswaan"],
  ["Hubungan Industri", "/hubungan-industri"],
  ["Sarana Prasarana", "/sarana-prasarana"],
  ["Berita", "/berita"],
  ["Aplikasi", "/aplikasi"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  const active = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-8 px-5 lg:px-8">
        <SchoolLogo />
        <nav
          className="hidden h-20 items-stretch xl:flex"
          aria-label="Navigasi utama"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`relative flex items-center px-3 text-[12px] font-bold tracking-[-.01em] transition-colors hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-text ${
                active(href)
                  ? "text-brand-text after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-brand-text"
                  : "text-slate-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="flex min-h-11 items-center gap-3 border-l border-slate-200 pl-5 text-sm font-extrabold text-slate-950 xl:hidden"
          onClick={() => menuRef.current?.showModal()}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
        >
          <span className="grid gap-1" aria-hidden="true">
            <span className="h-[2px] w-5 bg-slate-950" />
            <span className="h-[2px] w-5 bg-slate-950" />
          </span>
          Menu
        </button>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Menu utama"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(92vw,460px)] max-w-none overflow-y-auto bg-white shadow-2xl backdrop:bg-slate-950/40"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-6">
            <SchoolLogo onClick={closeMenu} />
            <button
              type="button"
              onClick={closeMenu}
              className="grid h-11 w-11 place-items-center border border-slate-200 text-2xl"
              aria-label="Tutup menu"
            >
              ×
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col py-4"
            aria-label="Navigasi seluler"
          >
            {links.map(([label, href], index) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={pathname === href ? "page" : undefined}
                className={`flex items-center justify-between border-b border-slate-200 py-4 text-xl font-extrabold ${active(href) ? "text-brand-text" : "text-slate-950"}`}
              >
                <span>
                  <span className="mr-4 text-xs font-bold text-slate-400">
                    0{index + 1}
                  </span>
                  {label}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
          <p className="text-sm leading-6 text-slate-500">
            Pendidikan vokasi teknologi dan rekayasa di Kota Bandung.
          </p>
        </div>
      </dialog>
    </header>
  );
}
