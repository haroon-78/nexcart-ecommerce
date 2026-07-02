"use client";

import React from "react";
import Link from "next/link";
import { X } from "lucide-react";

import Logo from "./Logo";
import { headerData } from "@/constants/data";
import SocialMedia from "./SocialMedia";

function SideMenu({ isOpen, onClose }) {
  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm text-white transition-all duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`min-w-72 max-w-96 w-[85%] h-screen bg-[#0f0f0f] border-r border-green-500/30 shadow-2xl p-8 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10">
          <Logo className="text-white" />

          <button
            onClick={onClose}
            className="rounded-full p-2 transition-all duration-300 hover:bg-green-500 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu */}
        <div className="mt-8 flex flex-col gap-2">
          {headerData?.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
              className="group flex items-center rounded-lg px-4 py-3 text-gray-300 transition-all duration-300 hover:bg-green-500 hover:text-white"
            >
              <span className="relative">
                {item.title}

                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
              </span>
            </Link>
            
          ))}
        </div>
<SocialMedia/>
        {/* Footer */}
        <div className="absolute bottom-8 left-8 right-8 border-t border-white/10 pt-5">
          <p className="text-center text-sm text-gray-500">
            © 2026{" "}
            <span className="text-white transition-colors duration-300 hover:text-green-400 cursor-pointer">
              Nex
            </span>
            <span className="text-green-400 transition-colors duration-300 hover:text-white cursor-pointer">
              Cart
            </span>
            . All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SideMenu;