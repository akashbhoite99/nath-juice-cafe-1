"use client";

/* =====================================================================
   ThreeErrorBoundary — if anything in the 3D scene throws (old graphics
   driver, blocked WebGL, a broken model file…), the visitor gets the
   still version of the hero instead of a blank or broken screen.
   ===================================================================== */

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; onError: () => void };

export default class ThreeErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D hero failed, showing the still version instead:", error);
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
