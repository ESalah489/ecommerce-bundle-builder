

import { BundleProvider } from "../features/bundle-builder/context/BundleContext";
import ErrorBoundary from "./ErrorBoundary";

export default function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <BundleProvider>{children}   
      </BundleProvider>
    </ErrorBoundary>
  );
}
