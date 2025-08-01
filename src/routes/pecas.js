import { knex } from "../database.js";

export async function pecasRoutes(fastify) {
  const bodySchema = {
    body: {
      type: "object",
      required: ["nome", "fabricante", "ano", "preco", "descricao", "quantidade"],
      properties: {
        nome: { type: "string", maximum: 255, minimum: 3 },
        fabricante: { type: "string", maximum: 255, minimum: 2 },
        ano: { type: "integer", minimum: 1900, maximum: new Date().getFullYear() },
        preco: { type: "number", multipleOf: 0.01, minimum: 0 },
        descricao: { type: "string", maximum: 1000 },
        quantidade: { type: "integer", minimum: 1 },
      },
    },
  };

  fastify.get("/pecas", async (request, reply) => {
    const { search } = request.query;

    if (search) {
      return await knex("pecas_automotivas")
        .select()
        .whereLike("nome", `%${search}%`)
        .orWhereLike("fabricante", `%${search}%`)
        .orWhere("ano", search)
        .orWhere("preco", search)
        .orWhereLike("descricao", `%${search}%`)
        .orWhere("quantidade", search)
        .orWhere("total", search);
    }

    return knex("pecas_automotivas").select("*");
  });

  fastify.post("/pecas", { schema: bodySchema }, async (request, reply) => {
    const { nome, fabricante, ano, preco, descricao, quantidade } = request.body;

    await knex("pecas_automotivas").insert({
      nome,
      fabricante,
      ano,
      preco,
      descricao,
      quantidade,
      total: preco * quantidade,
    });

    return reply.status(201).send();
  });

  fastify.get("/pecas/:id", async (request, reply) => {
    const { id } = request.params;
    return await knex("pecas_automotivas").select().where("id", id).first();
  });

  fastify.put("/pecas/:id", { schema: bodySchema }, async (request, reply) => {
    const { id } = request.params;
    const { nome, fabricante, ano, preco, descricao, quantidade } = request.body;

    await knex("pecas_automotivas")
      .where("id", id)
      .update({
        nome,
        fabricante,
        ano,
        preco,
        descricao,
        quantidade,
        total: preco * quantidade,
      });

    reply.status(204).send();
  });

  fastify.delete("/pecas/:id", async (request, reply) => {
    const { id } = request.params;

    await knex("pecas_automotivas").where("id", id).del();

    reply.status(204).send();
  });

  fastify.get("/pecas/total", async (request, reply) => {
    const resultado = await knex("pecas_automotivas")
      .sum("total", { as: "total" })
      .first();

    const total = resultado.total;

    const totalFormatado = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(total);

    return { total: totalFormatado };
  });
}