"use client";

import {
  MdMenu,
  MdNotificationsNone,
  MdKeyboardArrowDown,
} from "react-icons/md";

export default function AdminHeader({ setIsOpen, activeTitle }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#121212]/95 px-5 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(true)}
          className="text-[#DFDFDF] lg:hidden"
        >
          <MdMenu size={27} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-white md:text-xl">
            {activeTitle}
          </h2>

          <p className="hidden text-xs text-[#707070] sm:block">
            Manage your portfolio website
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative text-muted transition hover:text-accent">
          <MdNotificationsNone size={25} />

          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-accent" />
        </button>

        <div className="flex items-center gap-2 border-l border-white/10 pl-4 md:pl-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-accent to-[#E60026] font-bold text-white">
            N
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white">Admin</p>
            <p className="text-xs text-[#707070]">Administrator</p>
          </div>

          <MdKeyboardArrowDown className="text-muted" size={20} />
        </div>
      </div>
    </header>
  );
}