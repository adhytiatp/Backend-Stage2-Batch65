import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../middlewares/errorMiddleware";
import prisma from "../prisma/client";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticateJWT = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Access denied, token not found", 401));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new AppError("Access denied, token not found", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded;
    next();
  } catch (error) {
    next(new AppError("Token is invalid or expired", 403));
  }
};

export const authorizeProductOwner = async (
  req: any,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;
  const supplierId = req.user.id;

  const ownership = await prisma.stock.findUnique({
    where: {
      productId_supplierId: {
        productId: Number(id),
        supplierId: supplierId,
      },
    },
  });

  if (!ownership && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "You do not supply this product" });
  }
  next();
};

export const authorizeRole = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(
        new AppError(
          "Access denied, you do not have permission (Not Admin)",
          403,
        ),
      );
    }
    next();
  };
};
