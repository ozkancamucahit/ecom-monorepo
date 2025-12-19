import { CartLineItem } from "../db/schema";
import { CartEditRequestInput, CartRequestInput } from "../dto/cartRequest.dto";
import { CartRepositoryType } from "../repository/cart.repository";
import { logger, NotFoundError } from "../utils";
import { GetProductDetails } from "../utils/broker";

export const CreateCart = async (
  input: CartRequestInput,
  repo: CartRepositoryType
) => {
  // call catalog service
  const productDetails = await GetProductDetails(input.productId);
  logger.info(productDetails);

  if (productDetails.stock < input.quantiy) {
    throw new NotFoundError("product is out of stock");
  }

  return await repo.createCart(input.customerId, {
    productId: productDetails.id,
    price: productDetails.price.toString(),
    qty: input.quantiy,
    itemName: productDetails.name,
    variant: productDetails.variant,
  } as CartLineItem);
};

export const GetCart = async (id: number, repo: CartRepositoryType) => {
  const data = await repo.findCart(id);

  if (!data) {
    throw new NotFoundError("cart not found");
  }
  return data;
};

export const EditCart = async (
  input: CartEditRequestInput,
  repo: CartRepositoryType
) => {
  const data = await repo.updateCart(input.id, input.quantiy);
  return data;
};

export const DeleteCart = async (id: number, repo: CartRepositoryType) => {
  const data = await repo.deleteCart(id);
  return data;
};
