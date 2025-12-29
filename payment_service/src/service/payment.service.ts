import { GetOrderDetails } from "../utils/broker/api";
import { PaymentGateway } from "../utils";
import { SendPaymentUpdateMessage } from "./broker.service";

export const CreatePayment = async (
  userId: number,
  orderNumber: number,
  paymentGateway: PaymentGateway
) => {
  // get order details from order service
  const order = await GetOrderDetails(orderNumber);
  if (order.customerId !== userId) {
    throw new Error("user not authorised to create payment");
  }

  // create a new payment record

  const amountInCents = order.amount * 100;
  const orderMetadata = {
    orderNumber: order.orderNumber,
    userId: userId,
  };

  // call payment gateway to create payment

  const paymentResponse = await paymentGateway.createPayment(
    amountInCents,
    orderMetadata
  );

  // return payment secrets
  return {
    secret: paymentResponse.secret,
    pubKey: paymentResponse.pubKey,
    amount: amountInCents,
    order: order,
  };
};

export const VerifyPayment = async (
  paymentId: string,
  paymentGateway: PaymentGateway
) => {
  // call payment Gateway to verify payment
  const paymentResponse = await paymentGateway.getPayment(paymentId);

  // update order status through message broker
  await SendPaymentUpdateMessage({
    status: paymentResponse.status,
    paymentLog: paymentResponse.paymentLog,
    orderNumber: paymentResponse.orderNumber,
  });

  // return payment status <= not nacecessary just for response to frontend
  return {
    message: "payment verified",
    status: paymentResponse.status,
    paymentLog: paymentResponse.paymentLog,
  };
};
