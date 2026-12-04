import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "../../src/components/ui/button";
import {
  CheckboxField,
  SelectField,
  TextAreaField,
  TextField,
} from "../../src/components/ui/form-field";
import { InlineAlert } from "../../src/components/ui/inline-alert";

describe("accessible UI primitives", () => {
  it("exposes a named button and prevents repeat activation while loading", () => {
    render(<Button loading>Guardar</Button>);
    expect(screen.getByRole("button", { name: "Aguarde…" })).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("associates a text field label, hint and validation error", () => {
    render(<TextField label="Nome" name="name" hint="Nome público" error="Campo obrigatório" />);
    const input = screen.getByRole("textbox", { name: "Nome" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toContain("hint");
    expect(input.getAttribute("aria-describedby")).toContain("error");
  });

  it("uses a native labelled select and checkbox", () => {
    render(
      <>
        <SelectField label="Idioma" name="locale" options={[{ value: "pt", label: "Português" }]} />
        <CheckboxField label="Aceito" name="accepted" />
      </>,
    );
    expect(screen.getByRole("combobox", { name: "Idioma" })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Aceito" })).toBeInTheDocument();
  });

  it("renders a labelled textarea", () => {
    render(<TextAreaField label="Observações" name="notes" rows={3} />);
    expect(screen.getByRole("textbox", { name: "Observações" })).toBeInTheDocument();
  });

  it("announces errors with an alert role", () => {
    render(<InlineAlert tone="error">Falha de demonstração</InlineAlert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Falha de demonstração");
  });
});
