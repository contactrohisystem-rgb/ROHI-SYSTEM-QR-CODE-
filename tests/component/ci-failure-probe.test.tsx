import { describe, expect, it } from "vitest";

describe("P1-09 deliberate CI failure probe", () => {
  it("fails intentionally to prove the component-test gate blocks a bad change", () => {
    expect("intentional-red-probe").toBe("expected-green-result");
  });
});
