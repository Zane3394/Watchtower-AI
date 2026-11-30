import React from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';

interface State {
  hasError: boolean;
}

/**
 * Hardened top-level React ErrorBoundary:
 * Prevents blank crashes and avoids exposing raw internal stack traces in production UI.
 */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Intentionally suppress external error telemetry to preserve strict air-gapped zero-tracking posture
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen w-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
          <div className="max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-7 text-center shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-lg font-extrabold tracking-tight">Watchtower AI Encountered a Graphics Reset</h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              A WebGL or rendering interruption occurred on this device. Your local session runs strictly offline with
              zero remote tracking — click below to safely reinitialize the 3D Observatory.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-blue-700 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reload Watchtower AI</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
