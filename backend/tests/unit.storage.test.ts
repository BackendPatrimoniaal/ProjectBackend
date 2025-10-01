import { describe, it, expect } from "vitest";
import { ensureDataDir, saveAllocations, loadAllocations } from "../src/storage";

describe("storage", () => {
  it("saves and loads allocations", async () => {
    await ensureDataDir();
    await saveAllocations([{ id: "aX", tipo: "Financeira", titulo: "Teste", valorAtual: 1 }]);
    const data = await loadAllocations();
    expect(data?.[0].id).toBe("aX");
  });
});
