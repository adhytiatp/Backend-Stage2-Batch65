import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";

export const createSupplier = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, contactInfo } = req.body;
    const supplier = await prisma.supplier.create({
      data: { name, contactInfo },
    });
    res.status(201).json(supplier);
  } catch (error) {
    next(error);
  }
};

export const getsuppliers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const suppliers = await prisma.supplier.findMany();
    res.status(200).json(suppliers);
  } catch (error) {
    next(error);
  }
};
