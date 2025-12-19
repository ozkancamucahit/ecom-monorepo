import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import orderRoutes from "./routes/order.routes";
import cartRoutes from "./routes/cart.routes";
import { HandleErrorWithLogger, httpLogger } from "./utils";


const app = express();
// app.use(cors());
app.use(express.json());

app.use(httpLogger)
app.use(orderRoutes)
app.use(cartRoutes)

app.use("/", (req: Request, res: Response, next: NextFunction) => {
  return res.status(200).json({ message: "healthy" });
});

app.use(HandleErrorWithLogger)

export default app;
