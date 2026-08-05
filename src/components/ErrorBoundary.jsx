import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (typeof this.props.onError === 'function') {
      this.props.onError(error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return typeof this.props.fallback === 'function'
          ? this.props.fallback({ error: this.state.error })
          : this.props.fallback;
      }

      return (
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Something went wrong</h4>
          <p>{this.state.error?.message || 'The component failed to render.'}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
