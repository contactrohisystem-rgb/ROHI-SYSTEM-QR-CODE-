import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

// Component tests use explicit imports (no global test APIs), so React
// Testing Library's automatic cleanup cannot self-register. Clean up the
// rendered DOM after every test to keep tests isolated.
afterEach(() => {
  cleanup();
});
