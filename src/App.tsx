import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { SearchPage } from "@/features/search/SearchPage";
import { AppLayout } from "@/app/Layout";
import { Skeleton } from "@/components/ui/Skeleton";

// ─── Lazy-loaded route ────────────────────────────────────────────────────────

const ProfileDetailPage = lazy(
  () => import("@/features/profiles/ProfileDetailPage").then((m) => ({ default: m.ProfileDetailPage }))
);

// ─── 404 page ─────────────────────────────────────────────────────────────────

function NotFoundPage() {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <p className="text-6xl font-bold text-gray-800 mb-4">404</p>
        <h1 className="text-xl font-semibold text-gray-200 mb-2">Page not found</h1>
        <p className="text-sm text-gray-500 mb-6">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <a
          href="/"
          className="text-sm text-indigo-400 hover:text-indigo-300 underline transition-colors"
        >
          Back to search
        </a>
      </div>
    </AppLayout>
  );
}

// ─── Profile page fallback ────────────────────────────────────────────────────

function ProfileFallback() {
  return (
    <AppLayout>
      <div className="px-4 py-8 max-w-3xl mx-auto">
        <div className="space-y-6">
          <Skeleton className="h-5 w-28" />
          <div className="flex gap-6">
            <Skeleton className="w-24 h-24 rounded-full shrink-0" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-52" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

function App() {
  return (
    <BrowserRouter>
      <Toaster position="bottom-right" />
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route
          path="/profile/:username"
          element={
            <AppLayout>
              <Suspense fallback={<ProfileFallback />}>
                <ProfileDetailPage />
              </Suspense>
            </AppLayout>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
