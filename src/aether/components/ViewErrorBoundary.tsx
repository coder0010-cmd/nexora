import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ViewErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[AETHER-X ViewErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 28,
            textAlign: 'center',
          }}
        >
          <p className="ax-kicker">Recovery Mode</p>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 400, margin: '6px 0' }}>
            {this.props.fallbackTitle ?? 'Module temporarily unavailable'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, maxWidth: 420 }}>
            {this.state.message}
          </p>
          <button
            type="button"
            className="ax-btn"
            style={{ marginTop: 12 }}
            onClick={() => this.setState({ hasError: false, message: '' })}
          >
            Retry View
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
