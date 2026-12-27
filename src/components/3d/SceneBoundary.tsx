"use client";

import { Component, type ReactNode } from "react";

/** If the 3D scene throws, it is removed and the still image underneath remains. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
