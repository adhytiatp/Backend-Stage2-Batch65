import { Request, response, Response } from "express";
import { orders, Order } from "../models/order-model";
import { products } from "../models/product-model";

export const checkout = (req: Request, res: Response) => {
  const { items } = req.body;
  let total = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product || product.stock < item.quantity) {
      return res
        .status(400)
        .json({ message: `Stok Produk ${item.productId} tidak cukup!` });
    }
    total += product.price * item.quantity;
    product.stock -= item.quantity;
  }

  const newOrder: Order = {
    id: `INV-${Date.now()}`,
    items,
    totalPrice: total,
    createdAt: new Date(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
};
