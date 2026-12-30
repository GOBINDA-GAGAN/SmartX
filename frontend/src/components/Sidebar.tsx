
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  House,
  BookOpen,
  CalendarDays,
  NotebookPen,
  Bookmark,
  ChartNoAxesCombined,
  CodeXml,
  Cpu,
  Atom,
  Database,
  Server,
  Cloud,
  FolderKanban,
  Network,
  BrainCircuit,
  FolderHeart,
  FileText,
  ClipboardCheck,
  Search,
  Plus,
  Settings,
  HelpCircle,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";

import sidebarData from "../data/sidebar.json";

interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  path?: string;
  progress?: number;
}

interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

interface SidebarProps {
  onQuickAdd?: () => void;
  onSearch?: () => void;
  onCollapseChange?: (collapsed: boolean) => void;
}

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  House,
  BookOpen,
  CalendarDays,
  NotebookPen,
  Bookmark,
  ChartNoAxesCombined,
  CodeXml,
  Cpu,
  Atom,
  Database,
  Server,
  Cloud,
  FolderKanban,
  Network,
  BrainCircuit,
  FolderHeart,
  FileText,
  ClipboardCheck,
  Search,
  Plus,
  Settings,
  HelpCircle,
  UserRound,
};

const sections = sidebarData.sections as SidebarSection[];

export default function Sidebar({
  onQuickAdd,
  onSearch,
  onCollapseChange,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapseChange?.(next);
  };

  const renderItem = (item: SidebarItem) => {
    const Icon = iconMap[item.icon] ?? BookOpen;

    return (
      <NavLink
        key={item.id}
        to={item.path ?? "/"}
        onClick={() => setMobileOpen(false)}
        title={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          `flex items-center rounded-md px-2 py-1.5 text-[11px] transition ${
            collapsed ? "justify-center" : "gap-2"
          } ${
            isActive
              ? "bg-secondary-container font-medium text-primary"
              : "text-muted hover:bg-surface-container hover:text-foreground"
          }`
        }
      >
        <Icon size={14} className="shrink-0" />

        {!collapsed && (
          <>
            <span className="min-w-0 flex-1 truncate">
              {item.label}
            </span>

            {item.progress !== undefined && (
              <span className="text-[9px] text-muted">
                {item.progress}%
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const content = (
    <div className="flex h-full flex-col bg-surface">
      {/* Brand */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-outline-variant px-3">
        <div className="flex min-w-0 items-center gap-2">
          <div className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-background">
            <GraduationCap size={15} />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold">
                {sidebarData.brand.name}
              </p>
              <p className="truncate text-[9px] text-muted">
                {sidebarData.brand.subtitle}
              </p>
            </div>
          )}
        </div>

        <button
          onClick={toggleCollapse}
          className="hidden rounded p-1 text-muted hover:bg-surface-container lg:flex"
          title={collapsed ? "Expand" : "Collapse"}
        >
          {collapsed ? (
            <PanelLeftOpen size={14} />
          ) : (
            <PanelLeftClose size={14} />
          )}
        </button>

        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden"
        >
          <X size={15} />
        </button>
      </div>

      {/* Search + Quick Add */}
      <div className="space-y-2 px-2.5 pt-3">
        <button
          onClick={onSearch}
          className={`flex w-full items-center rounded-md border border-outline-variant bg-surface-bright px-2.5 py-2 text-[10px] text-muted ${
            collapsed ? "justify-center" : "gap-2"
          }`}
        >
          <Search size={13} />

          {!collapsed && (
            <>
              <span className="flex-1 text-left">Search...</span>
              <span className="text-[9px]">Ctrl+K</span>
            </>
          )}
        </button>

        <button
          onClick={onQuickAdd}
          className={`flex w-full items-center justify-center rounded-md bg-primary px-2.5 py-2 text-[10px] font-medium text-background ${
            collapsed ? "" : "gap-1.5"
          }`}
        >
          <Plus size={13} />
          {!collapsed && "Quick Add"}
        </button>
      </div>

      {/* Single Level Navigation */}
      <nav className="mt-4 flex-1 space-y-4 overflow-y-auto px-2 pb-3">
        {sections.map((section) => (
          <div key={section.id}>
            {!collapsed && (
              <p className="mb-1.5 px-2 text-[9px] font-semibold uppercase tracking-wider text-muted">
                {section.title}
              </p>
            )}

            <div className="space-y-0.5">
              {section.items.map((item) => renderItem(item))}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile + Settings */}
   <div className="shrink-0 border-t border-outline-variant p-2">
  <div className="flex items-center justify-between gap-1">
    {/* Profile */}
    <NavLink
      to={sidebarData.profile.path}
      title={sidebarData.profile.name}
      className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md p-1.5 hover:bg-surface-container"
    >
      <div className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary-container">
        <UserRound size={14} />
      </div>

      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium">
            {sidebarData.profile.name}
          </p>
          <p className="truncate text-[9px] text-muted">
            {sidebarData.profile.role}
          </p>
        </div>
      )}
    </NavLink>

    {/* Settings */}
    <NavLink
      to="/settings"
      title="Settings"
      className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-surface-container"
    >
      <Settings size={14} />
    </NavLink>

    {/* Help */}
    <NavLink
      to="/help"
      title="Help"
      className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-surface-container"
    >
      <HelpCircle size={14} />
    </NavLink>
  </div>
</div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-2 top-2 z-40 rounded-md border border-outline-variant bg-surface p-2 lg:hidden"
      >
        <Menu size={16} />
      </button>

      {/* Desktop Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-30 hidden h-screen border-r border-outline-variant transition-all duration-200 lg:block ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        {content}
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="h-full w-60 border-r border-outline-variant shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
