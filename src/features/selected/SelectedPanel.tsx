import { AnimatePresence, motion } from "framer-motion";
import { RiCloseLine, RiDeleteBin7Line } from "react-icons/ri";
import { Button } from "@/components/ui/Button";
import { SelectedCard } from "./SelectedCard";
import { EmptySelected } from "./EmptySelected";
import { useSelectedStore, useSelectedList, useSelectedCount } from "@/store/useSelectedStore";
import { cn } from "@/utils/cn";

// ─── Desktop sidebar panel ────────────────────────────────────────────────────

export function SelectedPanel() {
  const selectedList = useSelectedList();
  const count = useSelectedCount();
  const clearAll = useSelectedStore((s) => s.clearAll);

  return (
    <aside
      aria-label="Selected influencers list"
      className={cn(
        "flex flex-col w-72 shrink-0",
        "bg-gray-950 border-l border-gray-800",
        "h-[calc(100vh-57px)] sticky top-[57px]", // stick below the header
        "overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-gray-200">Your List</h2>
          {count > 0 && (
            <span className="bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </div>
        {count > 0 && (
          <Button
            variant="danger"
            size="sm"
            onClick={clearAll}
            aria-label="Remove all influencers from list"
            className="text-xs"
          >
            <RiDeleteBin7Line aria-hidden="true" />
            Clear all
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {count === 0 ? (
          <EmptySelected />
        ) : (
          <div className="p-3 space-y-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {selectedList.map((influencer) => (
                <SelectedCard key={influencer.id} influencer={influencer} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      {count > 0 && (
        <div className="shrink-0 p-4 border-t border-gray-800">
          <div className="text-xs text-gray-500 text-center">
            {count} influencer{count !== 1 ? "s" : ""} selected
          </div>
        </div>
      )}
    </aside>
  );
}

// ─── Mobile drawer ────────────────────────────────────────────────────────────

interface SelectedDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SelectedDrawer({ open, onClose }: SelectedDrawerProps) {
  const selectedList = useSelectedList();
  const count = useSelectedCount();
  const clearAll = useSelectedStore((s) => s.clearAll);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-label="Selected influencers"
            className="fixed right-0 top-0 bottom-0 z-50 w-80 max-w-[90vw] flex flex-col bg-gray-950 border-l border-gray-800 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 shrink-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-gray-200">Your List</h2>
                {count > 0 && (
                  <span className="bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {count > 0 && (
                  <Button variant="danger" size="sm" onClick={clearAll} aria-label="Clear all">
                    <RiDeleteBin7Line aria-hidden="true" />
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close panel">
                  <RiCloseLine className="text-base" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {count === 0 ? (
                <EmptySelected />
              ) : (
                <div className="p-3 space-y-2">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {selectedList.map((influencer) => (
                      <SelectedCard key={influencer.id} influencer={influencer} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {count > 0 && (
              <div className="shrink-0 p-4 border-t border-gray-800">
                <div className="text-xs text-gray-500 text-center">
                  {count} influencer{count !== 1 ? "s" : ""} selected
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
