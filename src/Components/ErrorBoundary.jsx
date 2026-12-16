import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6">
          <h1 className="font-playfair text-2xl text-[#8E1616]">Something went wrong</h1>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-2 rounded-lg bg-linear-to-r from-[#8E1616] to-[#C34B4B] font-lato text-white cursor-pointer hover:opacity-90 transition"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}