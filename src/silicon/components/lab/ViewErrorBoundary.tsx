import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
}

export class ViewErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="su-page-view"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center' }}
        >
          <p style={{ margin: 0, color: '#f2f0ea', fontWeight: 600 }}>
            {this.props.fallbackTitle ?? 'This lab view hit an unexpected rendering error.'}
          </p>
          <button
            type="button"
            className="su-pill-btn active"
            onClick={() => this.setState({ hasError: false })}
          >
            Retry View
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
