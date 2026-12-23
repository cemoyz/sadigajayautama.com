import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-accent">
        404 • Halaman Tidak Ditemukan
      </p>
      <h1 className="moonex-heading mt-4 text-5xl font-extrabold sm:text-6xl">
        Oops, Halaman Tidak Ada
      </h1>
      <p className="mt-4 max-w-md text-sm text-ink-secondary sm:text-base">
        Halaman yang Anda cari mungkin telah dipindahkan atau alamat URL-nya
        tidak sesuai.
      </p>
      <Link
        href="/"
        className="moonex-arrow-link mt-8 bg-brand-primary px-7 py-4 text-xs text-white hover:bg-brand-accent hover:text-white"
      >
        Kembali ke Beranda
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          className="h-3.5 w-3.5"
          viewBox="0 0 17 17"
        >
          <path d="M16 .997V10h-1V2.703L4.683 13l-.707-.708L14.291 1.997H6.975v-1H16z" />
        </svg>
      </Link>
    </div>
  );
}
