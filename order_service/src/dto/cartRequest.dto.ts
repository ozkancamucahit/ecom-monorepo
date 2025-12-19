import { Static, Type } from "@sinclair/typebox";

export const CartRequestSchema = Type.Object({
  productId: Type.Integer(),
  customerId: Type.Integer(),
  quantiy: Type.Integer(),
});

export type CartRequestInput = Static<typeof CartRequestSchema>;

export const CartEditRequestSchema = Type.Object({
  id: Type.Required(Type.Integer()),
  quantiy: Type.Required(Type.Integer()),
});
export type CartEditRequestInput = Static<typeof CartEditRequestSchema>;
