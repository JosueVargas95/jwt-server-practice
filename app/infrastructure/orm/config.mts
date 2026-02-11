import { env } from "../../config/config.mjs";

import { Sequelize } from "sequelize";

export const sequelize = new Sequelize({
  host: env.finwareDB.host,
  database: env.finwareDB.database,
  port: env.finwareDB.port,
  username: env.finwareDB.username,
  password: env.finwareDB.password,
  dialect: "postgres",
  logging: false,
});
