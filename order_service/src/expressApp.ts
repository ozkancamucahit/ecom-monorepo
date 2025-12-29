import express, { Request, Response, NextFunction } from "express";
import orderRoutes from "./routes/order.routes";
import cartRoutes from "./routes/cart.routes";
import { HandleErrorWithLogger, httpLogger } from "./utils";
import { InitializeBroker } from "./service/broker.service";

export const ExpressApp = async () => {
  const app = express();
  // app.use(cors());
  app.use(express.json());

  app.use(httpLogger);

  await InitializeBroker();

  app.use(orderRoutes);
  app.use(cartRoutes);

  app.use("/", (req: Request, res: Response, next: NextFunction) => {
    return res.status(200).json({ message: "healthy" });
  });

  app.use(HandleErrorWithLogger);

  return app;
};
