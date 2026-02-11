import express, {
  json,
  urlencoded,
  type Request,
  type Response,
} from "express";
import { env } from "./config/config.mjs";
import router from "./interface_adapters/routes/index.mjs";

const app = express();
const port = env.port;

app.use(json());
app.use(urlencoded());

app.use("/api/v1", router);

app.get("/", (_: Request, res: Response) => {
  res.status(200).send({
    message: `I'm alive`,
  });
});

app.listen(port, () => {
  console.info(`App listening is port: ${port}`);
});
