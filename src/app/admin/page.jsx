"use client";

import { useState } from "react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import DashboardOverview from "@/components/admin/DashboardOverview";

import { adminMenu } from "@/data/adminData";
import HeroManagement from "@/components/admin/HeroManagement";
import AboutManagement from "@/components/admin/AboutManagement";
import ServicesManagement from "@/components/admin/ServicesManagement";
import SkillsManagement from "@/components/admin/SkillsManagement";

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [isOpen, setIsOpen] = useState(false);

  const activeMenu = adminMenu.find(
    (item) => item.id === activeSection
  );

  return (
    <div className="min-h-screen bg-background text-white">
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      <div className="min-h-screen lg:ml-65"> 

        <main className="p-5 md:p-8">
          {activeSection === "overview" && <DashboardOverview />}
          {activeSection === "hero" && <HeroManagement />}
          {activeSection === "about" && <AboutManagement />}
          {activeSection === "services" && <ServicesManagement />}
          {activeSection === "skills" && <SkillsManagement />}

        </main>
      </div>
    </div>
  );
}