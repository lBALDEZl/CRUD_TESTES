
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export const up = async (knex) => {
    await knex.schema.createTable("pecas_automotivas", (table) => {
      table.increments("id");
      table.string("nome").notNullable();
      table.string("fabricante").notNullable();
      table.integer("ano").notNullable();
      table.decimal("preco", 10, 2).notNullable();
      table.string("descricao", 1000).notNullable();
      table.integer("quantidade").notNullable();
      table.decimal("total", 10, 2).notNullable();
    });
  };
  
  /**
   * @param { import("knex").Knex } knex
   * @returns { Promise<void> }
   */
  export const down = async (knex) => {
    await knex.schema.dropTable("pecas_automotivas");
  };
