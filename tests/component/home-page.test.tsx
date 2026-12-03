import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/app/page";

describe("HomePage", () => {
  it("renders the ROHI SYSTEM application title", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: "ROHI SYSTEM" })).toBeInTheDocument();
  });

  it("presents the Phase 1 foundation status in Portuguese", () => {
    render(<HomePage />);
    expect(screen.getByText(/Fase 1 — fundação do frontend/i)).toBeInTheDocument();
  });

  it("states truthfully that the demonstration uses synthetic data only", () => {
    render(<HomePage />);
    expect(screen.getByText(/dados sintéticos/i)).toBeInTheDocument();
  });
});
