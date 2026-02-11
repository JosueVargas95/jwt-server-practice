import { sequelize } from "./config.mjs";
import "./sequelize/models/index.mjs";

(async () => {
  try {
    await sequelize.authenticate();
    console.info(`Database connected: ${sequelize.getDatabaseName()}`);

    await sequelize.sync();
    console.info(`Modelos sincronizados: ${Object.keys(sequelize.models)}.`);
  } catch (error) {
    console.error(`Error connection sequelize: ${error}`);
  }
})();
