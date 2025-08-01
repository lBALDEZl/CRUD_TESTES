import Fastify from "fastify";
import { pecasRoutes } from "./routes/pecas.js";

const fastify = Fastify();

fastify.register(pecasRoutes);

fastify.get("/", async () => {
  return "API de Peças Automotivas funcionando!";
});

fastify.listen({ port: 3333 }).then(() => console.log("Servidor rodando na porta 3333"));