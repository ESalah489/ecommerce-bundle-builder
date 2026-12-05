import { Component } from "react";
import { AlertTriangle } from "lucide-react";
import Button from "../shared/components/ui/Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Application rendering error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-content-center justify-items-center gap-3 p-6 text-center text-Border">
          <AlertTriangle size={32} />

          <h1 className="m-0 font-manrope text-[24px] font-extrabold">
            Something went wrong
          </h1>

          <p className="text-[13px] text-[var(--muted)]">
            Please refresh the page and try again.
          </p>

          <Button
            variant="primary"
            onClick={() => window.location.reload()}
            className="gap-2 px-2 py-[6px] text-[17px] font-[400] leading-none tracking-normal text-White"
          >
            Refresh page
          </Button>
        </main>
      );
    }

    return this.props.children;
  }
}