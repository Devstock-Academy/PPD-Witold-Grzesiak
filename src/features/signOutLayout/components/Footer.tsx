"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer
      className="
        w-full
        h-[80px]
        bg-[#222426]
        shadow-[0_-4px_4px_rgba(0,0,0,0.25)]
        flex
        items-center
        justify-between
        px-10
      "
    >
      {/* LEFT LINKS */}
      <div className="flex items-center gap-10 text-white text-[16px] font-medium">
        <Link href="#" className="hover:opacity-80 transition">
          Devstock.pl
        </Link>

        <div className="h-[24px] w-[2px] bg-white opacity-60" />

        <Link href="#" className="hover:opacity-80 transition">
          Polityka prywatności
        </Link>

        <div className="h-[24px] w-[2px] bg-white opacity-60" />

        <Link href="#" className="hover:opacity-80 transition">
          Kontakt
        </Link>
      </div>

      {/* RIGHT COPYRIGHT */}
      <p className="text-white text-[16px] font-medium flex items-center gap-2">
        💛 Devstock © 2023
      </p>
    </footer>
  );
};

export default Footer;
