"use client";

import { create } from "zustand";
import type { DashboardRole } from "@/types/rbac";

interface PlatformState {
  activeRole: DashboardRole;
  sidebarCollapsed: boolean;
  commandOpen: boolean;
  locale: "en" | "so";
  setActiveRole: (role: DashboardRole) => void;
  toggleSidebar: () => void;
  setCommandOpen: (open: boolean) => void;
  toggleLocale: () => void;
}

export const usePlatformStore = create<PlatformState>((set) => ({
  activeRole: "owner",
  sidebarCollapsed: false,
  commandOpen: false,
  locale: "en",
  setActiveRole: (activeRole) => set({ activeRole }),
  toggleSidebar: () =>
    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  toggleLocale: () =>
    set((s) => ({ locale: s.locale === "en" ? "so" : "en" })),
}));
