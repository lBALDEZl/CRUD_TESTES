// knexfile.mjs
export default {
    development: {
      client: "sqlite3",
      connection: {
        filename: "./mydb.sqlite",
      },
      useNullAsDefault: true,
      migrations: {
        directory: "./migrations",
        loadExtensions: [".mjs"],
      },
    },
  };