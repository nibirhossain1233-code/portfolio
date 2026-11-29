"use client";

import { useState } from "react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import DashboardOverview from "@/components/admin/DashboardOverview";

import { adminMenu } from "@/data/adminData";

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [isOpen, setIsOpen] = useState(false);

  const activeMenu = adminMenu.find(
    (item) => item.id === activeSection
  );

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="min-h-screen lg:ml-65">
        <AdminHeader
          setIsOpen={setIsOpen}
          activeTitle={activeMenu?.name || "Dashboard"}
        />

        <main className="p-5 md:p-8">
          {activeSection === "overview" && <DashboardOverview />}

          {activeSection !== "overview" && (
            <div className="rounded-2xl border border-white/5 bg-white/4 p-8">
              <h2 className="text-xl font-bold text-white">
                {activeMenu?.name}
              </h2>

              <p className="mt-2 text-sm text-muted">
                This section will be implemented separately.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}