import expres, { Request, Response, NextFunction } from "express";
import { MessageBroker } from "../utils";
import { OrderEvent } from "../types";

const router = expres.Router();

router.post(
  "/order",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await MessageBroker.publish({
        topic: "OrderEvents",
        headers: { token: req.headers.authorization },
        event: OrderEvent.CREATE_ORDER,
        message: {
          orderId: 1,
          items: [
            {
              productId: 1,
              quantity: 1,
            },
            {
              productId: 2,
              quantity: 2,
            },
          ],
        },
      });
      return res.status(201).json({ message: "order created" });
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

router.get(
  "/order",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      return res.status(201).json({ message: "orders fetched" });
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);
router.delete(
  "/order/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      return res.status(201).json({ message: "order deleted" });
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

export default router;
