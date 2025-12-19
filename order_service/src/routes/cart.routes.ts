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
      return res.status(500).json(err.message);
    }
  }
);

router.get("/cart", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await service.GetCart(req.body, repo);
    return res.status(201).json(response);
  } catch (error) {
    const err = error as Error;
    return res.status(500).json(err.message);
  }
});

router.patch(
  "/cart/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = await service.EditCart(req.body, repo);
      return res.status(201).json(response);
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

router.delete(
  "/cart/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const response = await service.DeleteCart(req.body, repo);
      return res.status(201).json(response);
    } catch (error) {
      const err = error as Error;
      return res.status(500).json(err.message);
    }
  }
);

export default router;
