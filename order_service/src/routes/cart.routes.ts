import expres, { Request, Response, NextFunction } from "express";
import * as service from "../service/cart.service";
import * as repository from "../repository/cart.repository";
import { ValidateRequest } from "../utils/validator";
import { CartRequestInput, CartRequestSchema } from "../dto/cartRequest.dto";

const router = expres.Router();

const repo = repository.CartRepository;

router.post(
  "/cart",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const error = ValidateRequest<CartRequestInput>(
        req.body,
        CartRequestSchema
      );
      if (error) {
        return res.status(400).json({ error });
      }
      const response = await service.CreateCart(
        req.body as CartRequestInput,
        repo
      );
      return res.status(201).json(response);
    } catch (error) {
      const err = error as Error;
      return next(error);
    }
  }
);

router.get("/cart", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await service.GetCart(req.body.customerId, repo);
    return res.status(201).json(response);
  } catch (error) {
    const err = error as Error;
    return res.status(500).json(err.message);
  }
});

router.patch(
  "/cart/:lineItemId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lineItemId = req.params.lineItemId;
      const response = await service.EditCart(
        {
          id: +lineItemId,
          quantiy: req.body.qty,
        },
        repo
      );
      return res.status(201).json(response);
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

router.delete(
  "/cart/:lineItemId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lineItemId = req.params.lineItemId;
      const response = await service.DeleteCart(+lineItemId, repo);
      return res.status(201).json(response);
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

export default router;
