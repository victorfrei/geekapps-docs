import { prisma } from "@/prisma";
import type { FastifyInstance } from "fastify";

export default function Users(app: FastifyInstance) {
  app.get("/users", async function handler(req, reply) {
    const users = await prisma.user.findMany();

    return users;
  });
}
