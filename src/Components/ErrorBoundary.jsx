import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 text-center container mx-auto bg-red-50 border border-red-200 rounded-xl mt-10">
          <h2 className="text-2xl font-bold text-red-600">Application Error</h2>
          <p className="text-gray-600 mt-2">{this.state.error?.message || "An unexpected error occurred."}</p>
          <button 
            className="btn btn-error mt-4"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
