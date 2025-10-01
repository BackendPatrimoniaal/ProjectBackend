import { describe, it, expect, beforeAll, afterAll } from "vitest";
import supertest from "supertest";
import { spawn } from "node:child_process";
import path from "node:path";

let proc: ReturnType<typeof spawn>;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("e2e server", () => {
  beforeAll(async () => {
    proc = spawn("node", ["--loader", "tsx", path.join("src", "server.ts")], {
      env: { ...process.env, PORT: "3101", FRONT_ORIGIN: "http://localhost:3000" },
      stdio: "inherit"
    });
    await wait(800); // simples, só para exemplo
  });

  afterAll(() => {
    proc.kill("SIGTERM");
  });

  it("health ok", async () => {
    const res = await supertest("http://localhost:3101").get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
