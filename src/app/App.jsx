import ErrorBoundary from "./ErrorBoundary";
import AppProviders from "./AppProviders";
import BundleBuilder from "../features/bundle-builder/components/BundleBuilder";
import ReviewPanel from "../features/review/components/ReviewPanel";

export default function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <main className="mx-auto flex w-full max-w-[1280px] flex-col md:gap-4 md:p-3 lg:p-6 lg:flex-row lg:items-start lg:gap-6">
          <div className="min-w-0 lg:flex-1">
            <BundleBuilder />
          </div>
          <div className="lg:sticky lg:top-6 lg:w-[360px] lg:shrink-0">
            <ReviewPanel />
          </div>
        </main>
      </AppProviders>
    </ErrorBoundary>
  );
}