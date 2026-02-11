import { config } from "dotenv";

config();

interface IEnv {
  port: number;
  secretToken: string;
  finwareDB: {
    database: string;
    username: string;
    host: string;
    port: number;
    password: string;
  };
}

export const env: Readonly<IEnv> = {
  port: Number(process.env.PORT),
  secretToken: String(process.env.SECRET_TOKEN),
  finwareDB: {
    database: String(process.env.POSTGREST_DATABASE),
    username: String(process.env.POSTGREST_USERNAME),
    host: String(process.env.POSTGREST_HOST),
    port: Number(process.env.POSTGREST_PORT),
    password: String(process.env.POSTGREST_PASSWORD),
  },
};

console.info({ env });
