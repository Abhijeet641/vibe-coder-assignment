import { motion } from "framer-motion";

/** Empty state illustration when no influencers have been added. */
export function EmptySelected() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <div
        className="w-16 h-16 rounded-2xl bg-gray-800 border border-gray-700 flex items-center justify-center text-2xl mb-4"
        aria-hidden="true"
      >
        📋
      </div>
      <h3 className="text-sm font-semibold text-gray-300 mb-1">
        Your list is empty
      </h3>
      <p className="text-xs text-gray-500 max-w-[180px] leading-relaxed">
        Add influencers from the search results to build your campaign list.
      </p>
    </motion.div>
  );
}
