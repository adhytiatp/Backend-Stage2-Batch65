import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../middlewares/errorMiddleware";
import prisma from "../prisma/client";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticateJWT = (
  req: any,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  let token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

  if (!token && req.cookies && req.cookies.supplierToken) {
    token = req.cookies.supplierToken;
  }

  if (!token) {
    return res.status(401).json({ error: "Access denied, token not found" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ error: "Token is invalid or expired" });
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
