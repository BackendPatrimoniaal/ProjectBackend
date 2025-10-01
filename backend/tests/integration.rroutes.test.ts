import { describe, it, expect } from "vitest";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { allocationsRoutes } from "../src/routes/allocations";

describe("routes - allocations", () => {
  it("GET /allocations returns paginated payload", async () => {
    const app = Fastify();
    await app.register(cors);
    await app.register(allocationsRoutes);
    const res = await app.inject({ method: "GET", url: "/allocations" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body).toHaveProperty("items");
  });
});
