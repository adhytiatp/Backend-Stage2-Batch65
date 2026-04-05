import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, productId, quantity } = req.body;
    const order = await prisma.order.create({
      data: {
        userId: Number(userId),
        productId: Number(productId),
        quantity: Number(quantity),
      },
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: "Failed to create order" });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      include: { user: true, product: true },
    });
    res.status(200).json(orders);
  } catch (error) {
    res.status(400).json({ error: "Failed to retrieve orders" });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id: Number(id) },
      include: { user: true, product: true },
    });
    if (order) {
      res.status(200).json(order);
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  } catch (error) {
    res.status(400).json({ error: "Failed to retrieve order" });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { userId, productId, quantity } = req.body;
    const order = await prisma.order.update({
      where: { id: Number(id) },
      data: {
        userId: Number(userId),
        productId: Number(productId),
        quantity: Number(quantity),
      },
    });
    res.status(200).json(order);
  } catch (error) {
    res.status(400).json({ error: "Failed to update order" });
  }
};

export const getOrderSummary = async (req: Request, res: Response) => {
  try {
    const { page, limit } = req.query;

    const pageNumber = Number(page) || 1;
    const pageSize = Number(limit) || 10;
    const skip = (pageNumber - 1) * pageSize;
    const take = pageSize;

    const summary = await prisma.order.groupBy({
      by: ["userId"],
      _count: {
        _all: true,
      },
      _sum: {
        quantity: true,
      },
      orderBy: {
        userId: "asc",
      },
      skip,
      take,
    });

    res.status(200).json({
      data: summary,
      meta: {
        page: pageNumber,
        limit: pageSize,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve order summary" });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.order.delete({
      where: { id: Number(id) },
    });
    res.status(204).send("Delete successful");
  } catch (error) {
    res.status(400).json({ error: "Failed to delete order" });
  }
};
