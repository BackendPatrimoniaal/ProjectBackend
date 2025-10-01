import { FastifyInstance } from "fastify";
import { UserSchema } from "../schemas.js";
import { usersSeed } from "../data.js";

export async function usersRoutes(app: FastifyInstance) {
  app.get("/users", async (_req, reply) => {
    return reply.send(usersSeed.map((u) => UserSchema.parse(u)));
  });
}
