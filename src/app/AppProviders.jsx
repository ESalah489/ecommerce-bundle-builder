

import { BundleProvider } from "../features/bundle-builder/context/BundleContext";
import ErrorBoundary from "./ErrorBoundary";
import { Toaster } from "react-hot-toast";

export default function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <BundleProvider>{children}   
          <Toaster position="top-center" />
      </BundleProvider>
    </ErrorBoundary>
  );
}
