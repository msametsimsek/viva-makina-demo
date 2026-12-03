import { Component, type ErrorInfo, type ReactNode } from "react";
type Props = { children: ReactNode };
type State = { failed: boolean };
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV)
      console.error("Page rendering failed", error, info.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="container pt-6 pb-6" role="alert">
        <p className="eyebrow text-primary">VIVA MAKİNA</p>
        <h1>Sayfa yüklenemedi.</h1>
        <p>Bağlantınızı kontrol edip yeniden deneyebilirsiniz.</p>
        <div className="d-flex flex-wrap gap-3">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => window.location.reload()}
          >
            Yeniden dene
          </button>
          <a
            className="btn btn-outline-primary"
            href={import.meta.env.BASE_URL}
          >
            Ana sayfaya dön
          </a>
        </div>
      </main>
    );
  }
}
