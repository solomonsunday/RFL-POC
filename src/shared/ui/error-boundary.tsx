"use client";

import type { ErrorInfo, ReactNode } from "react";
import { Component } from "react";

type Props = { children: ReactNode; fallback: ReactNode };

export class ErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application boundary error", { error: error.message, info });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
