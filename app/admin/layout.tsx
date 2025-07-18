// app/admin/layout.tsx
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      {children}
    </div>
  );
}
