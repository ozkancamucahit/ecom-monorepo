import { CartRepositoryType } from "../types/repository.type";

const createCart = async (input: any): Promise<{}> => {
  return Promise.resolve({ message: "fake create response", input });
};
const findCart = async (): Promise<{}> => {
  return Promise.resolve({});
};
const updateCart = async (): Promise<{}> => {
  return Promise.resolve({});
};
const deleteCart = async (): Promise<{}> => {
  return Promise.resolve({});
};

export const CartRepository: CartRepositoryType = {
  create: createCart,
  find: findCart,
  update: updateCart,
  delete: deleteCart,
};
