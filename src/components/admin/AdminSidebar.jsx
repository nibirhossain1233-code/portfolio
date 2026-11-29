"use client";

import { adminMenu } from "@/data/adminData";
import { MdClose, MdLogout } from "react-icons/md";

export default function AdminSidebar({
  activeSection,
  setActiveSection,
  isOpen,
  setIsOpen,
}) {
  return (
    <>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-65 flex-col border-r border-white/10 bg-[#171717] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <h2 className="bg-linear-to-r from-accent to-accent bg-clip-text text-2xl font-extrabold text-transparent">
            NIBIR.DEV
          </h2>

          <button
            onClick={() => setIsOpen(false)}
            className="text-muted hover:text-white lg:hidden"
          >
            <MdClose size={25} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-5 px-3 text-xs font-bold uppercase tracking-[2px] text-[#707070]">
            Main Menu
          </p>

          <nav className="space-y-2">
            {adminMenu.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={21} />
                  <span>{item.name}</span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-accent" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 p-4">
          <button className="flex w-full items-center gap-4 rounded-lg px-4 py-3 text-sm font-semibold text-muted transition hover:bg-red-500/10 hover:text-red-400">
            <MdLogout size={21} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}