
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar";


export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar onCollapseChange={setCollapsed} />

      <main
        className={`min-h-screen transition-all duration-200 ${
          collapsed ? "lg:ml-16" : "lg:ml-60"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}
