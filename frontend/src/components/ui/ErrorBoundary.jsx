import { Component } from "react";

/**
 * A child should never see a blank screen because of a rendering error.
 * This catches React failures and offers a calm way back to the home screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // Kept in the console only; no data leaves the device.
    console.error("[JifunzeAI] screen failed to render", error, info?.componentStack);
  }

  handleRetry = () => {
    this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="crash-card" role="alert">
        <span className="crash-emoji" aria-hidden="true">🌤️</span>
        <h2>Let&apos;s try that again</h2>
        <p>
          Something went wrong on this screen. Your stars and lessons are safe.
        </p>
        <button type="button" className="primary-btn" onClick={this.handleRetry}>
          Try again
        </button>
      </div>
    );
  }
}
