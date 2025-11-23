import express from "express";
import routes from "./routes";
import cors from "cors";
class App {
  app: express.Application;

  constructor() {
    this.app = express();
    this.config();
    this.routes();
  }

  config() {
    this.app.use(express.json({ limit: "50mb" }));
    this.app.use(express.urlencoded({ extended: false }));
    this.app.use(cors());
  }

  routes() {
    this.app.use("/api", routes);
  }
}
const application = new App();
export default application.app;
