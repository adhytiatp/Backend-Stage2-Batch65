import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import { AppError } from "../middlewares/errorMiddleware";

export const transferPoints = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { senderId, receiverId, amount } = req.body;

    if (!senderId || !receiverId || !amount || amount <= 0) {
      throw new AppError("Invalid sender, receiver, or amount", 400);
    }

    if (senderId === receiverId) {
      throw new AppError("Cannot transfer points to yourself", 400);
    }

    const result = await prisma.$transaction(async (tx) => {
      const sender = await tx.user.findUnique({
        where: { id: Number(senderId) },
      });
      if (!sender) throw new AppError("Sender not found", 404);
      if (sender.points < amount)
        throw new AppError("Insufficient points", 400);

      const receiver = await tx.user.findUnique({
        where: { id: Number(receiverId) },
      });
      if (!receiver) throw new AppError("Receiver not found", 404);

      const updatedSender = await tx.user.update({
        where: { id: Number(senderId) },
        data: { points: { decrement: amount } },
      });

      const updatedReceiver = await tx.user.update({
        where: { id: Number(receiverId) },
        data: { points: { increment: amount } },
      });

      return { updatedSender, updatedReceiver };
    });

    res.status(200).json({
      message: "Transfer successful",
      data: {
        from: result.updatedSender.name,
        to: result.updatedReceiver.name,
        amount: amount,
        currentBalance: result.updatedSender.points,
      },
    });
  } catch (error) {
    res.status(error instanceof AppError ? error.statusCode : 500).json({
      error:
        error instanceof AppError ? error.message : "Failed to transfer points",
    });
  }
};
