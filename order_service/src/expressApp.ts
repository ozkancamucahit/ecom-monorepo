import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import orderRoutes from "./routes/order.routes";
import cartRoutes from "./routes/cart.routes";
import { HandleErrorWithLogger, httpLogger, logger } from "./utils";
import { MessageBroker } from "./utils/broker";
import { Consumer, Producer } from "kafkajs";

export const ExpressApp = async () => {
  const app = express();
  // app.use(cors());
  app.use(express.json());

  app.use(httpLogger);

  const producer = await MessageBroker.connectProducer<Producer>();

  producer.on("producer.connect", () => {
    console.log("Producer connected");
  });

  const consumer = await MessageBroker.connectConsumer<Consumer>();

  consumer.on("consumer.connect", () => {
    console.log("consumer connected");
  });

  await MessageBroker.subscribe((message) => {
    console.log("Consumer received message");
    console.log("Message received", message);
  }, "OrderEvents");

  app.use(orderRoutes);
  app.use(cartRoutes);

  app.use("/", (req: Request, res: Response, next: NextFunction) => {
    return res.status(200).json({ message: "healthy" });
  });

  app.use(HandleErrorWithLogger);

  return app;
};
