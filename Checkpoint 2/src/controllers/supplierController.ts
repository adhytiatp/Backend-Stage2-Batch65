import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { encrypt } from "../utils/encryption";

export const createSupplier = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, contactInfo, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const supplier = await prisma.supplier.create({
      data: { name, contactInfo, email, password: hashedPassword },
    });
    res.status(201).json(supplier);
  } catch (error) {
    next(error);
  }
};

export const loginSupplier = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const supplier = await prisma.supplier.findUnique({ where: { email } });

    if (!supplier || !(await bcrypt.compare(password, supplier.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: supplier.id, role: "SUPPLIER" },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" },
    );

    res.cookie("supplierToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ message: "Login successful", token });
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
