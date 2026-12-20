import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Last-resort recovery UI: if a render error takes down the tree, keep a
 * readable, accessible page with a reload action instead of a blank screen.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Miguel Hub crashed:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="error-fallback" role="alert">
        <h1>Something went wrong</h1>
        <p>The vault hit an unexpected error. Reload to try again.</p>
        <button
          type="button"
          className="play-all-btn"
          onClick={() => window.location.reload()}
          style={{ touchAction: 'manipulation' }}
        >
          Reload Miguel Hub
        </button>
      </main>
    );
  }
}
