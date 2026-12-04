import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/app/page";

describe("HomePage", () => {
  it("renders the ROHI SYSTEM title and Phase 1 foundation status", async () => {
    render(await HomePage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByRole("heading", { level: 1, name: "ROHI SYSTEM." })).toBeInTheDocument();
    expect(screen.getByText(/Fase 1 — fundação do frontend/i)).toBeInTheDocument();
  });

  it("states truthfully that the demonstration uses synthetic data only", async () => {
    render(await HomePage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText(/^Esta demonstração usa apenas dados sintéticos/i)).toBeInTheDocument();
    expect(screen.getByText(/Não existe backend/i)).toBeInTheDocument();
  });

  it("offers all four Phase 1 preview surfaces", async () => {
    render(await HomePage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByRole("link", { name: /experiência do cliente/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /gestor/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /empregado de mesa/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /cozinha/i })).toBeInTheDocument();
  });
});
