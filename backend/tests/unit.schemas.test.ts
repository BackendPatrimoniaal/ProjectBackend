import { describe, it, expect } from "vitest";
import { AllocationSchema } from "../src/schemas";

describe("schemas", () => {
  it("AllocationSchema parse ok", () => {
    const a = AllocationSchema.parse({
      id: "a1",
      tipo: "Financeira",
      titulo: "CDB",
      valorAtual: 100
    });
    expect(a.id).toBe("a1");
  });
});
