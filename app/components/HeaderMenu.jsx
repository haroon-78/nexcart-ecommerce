"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerData } from "@/constants/data";

function HeaderMenu() {
  const pathname = usePathname();

  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-semibold">
      {headerData?.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className={`relative group hover:text-green-400 hoverEffect ${
            pathname === item.href ? "text-green-400" : ""
          }`}
        >
          {item.title}

          <span
            className={`absolute -bottom-0.5 left-1/2 h-0.5 bg-green-400 transition-all duration-300
            ${
              pathname === item.href
                ? "w-1/2 left-0"
                : "w-0 group-hover:w-1/2 group-hover:left-0"
            }`}
          />

          <span
            className={`absolute -bottom-0.5 right-1/2 h-0.5 bg-green-400 transition-all duration-300
            ${
              pathname === item.href
                ? "w-1/2 right-0"
                : "w-0 group-hover:w-1/2 group-hover:right-0"
            }`}
          />
        </Link>
      ))}
    </div>
  );
}

export default HeaderMenu;