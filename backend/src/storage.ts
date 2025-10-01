import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { AllocationDTO, HistoryItemDTO, SimulationDTO } from "./schemas.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");
const ALLOC_PATH = path.join(DATA_DIR, "allocations.json");
const HIST_PATH = path.join(DATA_DIR, "history.json");
const SIM_PATH  = path.join(DATA_DIR, "simulations.json");

export async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(p: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(p, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
async function writeJson<T>(p: string, data: T) {
  await fs.writeFile(p, JSON.stringify(data, null, 2), "utf8");
}

export async function loadAllocations() {
  return readJson<AllocationDTO[]>(ALLOC_PATH);
}
export async function saveAllocations(data: AllocationDTO[]) {
  return writeJson(ALLOC_PATH, data);
}

export async function loadHistory() {
  return readJson<HistoryItemDTO[]>(HIST_PATH);
}
export async function saveHistory(data: HistoryItemDTO[]) {
  return writeJson(HIST_PATH, data);
}

export async function loadSimulations() {
  return readJson<SimulationDTO[]>(SIM_PATH);
}
export async function saveSimulations(data: SimulationDTO[]) {
  return writeJson(SIM_PATH, data);
}
