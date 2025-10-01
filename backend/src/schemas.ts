import { z } from "zod";

/* ---------- Allocations ---------- */
export const AllocationSchema = z.object({
  id: z.string(),
  tipo: z.enum(["Financeira", "Imobilizada"]),
  titulo: z.string(),
  valorAtual: z.number().optional(),
  dataInicio: z.string().optional(),
  ultimaAtualizacao: z.string().optional(),
  status: z.string().optional(),
  progresso: z
    .object({ atual: z.number(), total: z.number() })
    .optional(),
  tags: z.array(z.string()).optional()
});
export type AllocationDTO = z.infer<typeof AllocationSchema>;

export const AllocationCreateSchema = AllocationSchema.omit({
  id: true,
  ultimaAtualizacao: true
}).partial({
  valorAtual: true,
  dataInicio: true,
  status: true,
  progresso: true,
  tags: true
});

export const AllocationUpdateSchema = z.object({
  valorAtual: z.number()
});

export const GetAllocationsQuerySchema = z.object({
  q: z.string().optional(),
  tipo: z.enum(["Financeira", "Imobilizada"]).optional(),
  status: z.string().optional(),
  sort: z.enum(["titulo-az","valor-desc","valor-asc","atualizacao-recente"]).optional(),
  page: z.coerce.number().min(1).optional(),
  pageSize: z.coerce.number().min(1).max(100).optional()
});
export type GetAllocationsQuery = z.infer<typeof GetAllocationsQuerySchema>;

export const PaginatedAllocationsResponseSchema = z.object({
  items: z.array(AllocationSchema),
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
  totalPages: z.number()
});

/* ---------- History ---------- */
export const HistoryItemSchema = z.object({
  id: z.string(),
  date: z.string(), // ISO
  title: z.string(),
  description: z.string().optional(),
  kind: z.enum(["alocacao","simulacao","seguro"]),
  allocationId: z.string().optional()
});
export type HistoryItemDTO = z.infer<typeof HistoryItemSchema>;

export const GetHistoryQuerySchema = z.object({
  allocationId: z.string().optional(),
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional()
});
export const PaginatedHistorySchema = z.object({
  items: z.array(HistoryItemSchema),
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number()
});

/* ---------- Simulations ---------- */
export const SimulationSchema = z.object({
  id: z.string(),
  data: z.string(), // ISO date
  patrimonioFinal: z.number(),
  idadeAposentadoria: z.number(),
  rotulo: z.string()
});
export type SimulationDTO = z.infer<typeof SimulationSchema>;

export const SimulationCreateSchema = SimulationSchema.omit({ id: true });

export const GetSimulationsQuerySchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional()
});
export const PaginatedSimulationsSchema = z.object({
  items: z.array(SimulationSchema),
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  totalPages: z.number()
});

/* ---------- Users ---------- */
export const UserSchema = z.object({
  id: z.string(),
  name: z.string()
});
export type UserDTO = z.infer<typeof UserSchema>;
