import expres, { Request, Response, NextFunction } from "express";

const router = expres.Router();

router.post(
  "/order",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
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
