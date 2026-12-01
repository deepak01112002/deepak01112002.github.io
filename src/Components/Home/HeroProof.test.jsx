import React from "react";
import { act, render, screen } from "@testing-library/react";
import HeroProof from "./HeroProof";

describe("hero statistics", () => {
  const originalObserver = window.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.IntersectionObserver = originalObserver;
    window.matchMedia = originalMatchMedia;
    jest.restoreAllMocks();
  });

  it("shows final values immediately when reduced motion is requested", () => {
    window.matchMedia = () => ({ matches: true });
    render(<HeroProof />);
    expect(screen.getByText("300+")).toBeInTheDocument();
    expect(screen.getByText("10K+")).toBeInTheDocument();
    expect(screen.getByText("15+")).toBeInTheDocument();
  });

  it("counts to the final values once the statistics become visible", () => {
    window.matchMedia = () => ({ matches: false });
    let onIntersection;
    window.IntersectionObserver = class {
      constructor(callback) { onIntersection = callback; }
      observe() {}
      disconnect() {}
    };
    let nextFrame;
    jest.spyOn(window, "requestAnimationFrame").mockImplementation(callback => {
      nextFrame = callback;
      return 1;
    });
    jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
    render(<HeroProof />);
    act(() => onIntersection([{ isIntersecting: true }]));
    expect(screen.getAllByText("0+")).toHaveLength(2);
    act(() => nextFrame(0));
    act(() => nextFrame(1200));
    expect(screen.getByText("300+")).toBeInTheDocument();
    expect(screen.getByText("10K+")).toBeInTheDocument();
    expect(screen.getByText("15+")).toBeInTheDocument();
  });
});
