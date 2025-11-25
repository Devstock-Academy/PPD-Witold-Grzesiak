"use client";

import Image from "next/image";
import Link from "next/link";

const SignOutTopbar = () => {
  return (
    <div
      className="
        w-full 
        h-[80px] 
        bg-[#222426] 
        shadow-md 
        flex 
        justify-between 
        items-center 
        px-10 
        absolute 
        top-[40px] 
        left-0
      "
    >
      {/* LOGO */}
      <Link href="/pl/landing" className="flex items-center gap-2">
        <Image
          src="/logoNavbar.svg"
          alt="Devstock logo"
          width={120}
          height={44}
          className="object-contain"
        />
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-8 text-white text-[16px] font-medium">
        <Link href="#" className="hover:opacity-80 transition">
          Devstock.pl
        </Link>

        <div className="w-[2px] h-[24px] bg-white opacity-50" />

        <Link href="#" className="hover:opacity-80 transition">
          Zaloguj się
        </Link>

        {/* BUTTON */}
        <button
          className="
            bg-[#0074F0] 
            text-white 
            px-5 
            h-[40px] 
            rounded-lg 
            font-medium 
            hover:opacity-90 
            transition
          "
        >
          Rejestracja
        </button>
      </div>
    </div>
  );
};

export default SignOutTopbar;
