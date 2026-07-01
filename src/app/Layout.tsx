import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { RiListCheck2 } from "react-icons/ri";
import { SelectedDrawer } from "@/features/selected/SelectedPanel";
import { useSelectedCount } from "@/store/useSelectedStore";
import { cn } from "@/utils/cn";

interface LayoutProps {
  children: React.ReactNode;
  /** Show the persistent right sidebar (desktop selected list). */
  sidebar?: React.ReactNode;
}

export function AppLayout({ children, sidebar }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const selectedCount = useSelectedCount();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-gray-100">
      {/* ── Top Nav ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 h-[57px] flex items-center border-b border-gray-800 bg-gray-950/80 backdrop-blur-md px-4 gap-4">
        <Link
          to="/"
          className={cn(
            "flex items-center gap-2 text-sm font-semibold text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          )}
          aria-label="Wobb — back to home"
        >
          <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            W
          </span>
          <span className="hidden sm:inline">Wobb</span>
        </Link>

        <div className="flex-1" />

        {/* Mobile list button */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label={`Open selected list (${selectedCount} selected)`}
          className={cn(
            "lg:hidden relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
            "text-sm font-medium border transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
            selectedCount > 0
              ? "bg-indigo-600/10 text-indigo-300 border-indigo-500/30"
              : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-700"
          )}
        >
          <RiListCheck2 className="text-base" aria-hidden="true" />
          <span>List</span>
          {selectedCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
            >
              {selectedCount}
            </motion.span>
          )}
        </button>

        {/* Theme indicator pill */}
        {isHome && (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-900 border border-gray-800 text-xs text-gray-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Live
          </div>
        )}
      </header>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Main content */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          {children}
        </main>

        {/* Desktop sidebar */}
        {sidebar && (
          <div className="hidden lg:block">
            {sidebar}
          </div>
        )}
      </div>

      {/* Mobile drawer */}
      <SelectedDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
