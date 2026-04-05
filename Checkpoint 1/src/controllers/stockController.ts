import { Request, Response, NextFunction } from "express";
import prisma from "../prisma/client";
import { StockError } from "../middlewares/errorMiddleware";

export const updateBatchStock = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { updates } = req.body;

    if (!Array.isArray(updates) || updates.length === 0) {
      throw new StockError("Invalid payload update", 400);
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedRecords = [];

      for (const update of updates) {
        const { productId, supplierId, quantityChange } = update;

        const supplier = await tx.supplier.findUnique({
          where: { id: Number(supplierId) },
        });
        if (!supplier) {
          throw new StockError(`Supplier with ID ${supplierId} not found`, 404);
        }

        const product = await tx.product.findUnique({
          where: { id: Number(productId) },
        });
        if (!product) {
          throw new StockError(`Product with ID ${productId} not found`, 404);
        }

        // Cari stok saat ini
        const currentStock = await tx.stock.findUnique({
          where: { productId_supplierId: { productId, supplierId } },
        });

        const currentQty = currentStock ? currentStock.quantity : 0;
        const newQty = currentQty + quantityChange;

        if (newQty < 0) {
          throw new StockError(
            `Stock of product ID ${productId} from supplier ID ${supplierId} is insufficient (would become ${newQty})`,
            400,
          );
        }

        // Jalankan Update atau Create (Upsert)
        const updated = await tx.stock.upsert({
          where: { productId_supplierId: { productId, supplierId } },
          update: { quantity: newQty },
          create: { productId, supplierId, quantity: newQty },
        });

        updatedRecords.push(updated);
      }

      return updatedRecords;
    });

    res.status(200).json({
      status: "success",
      message: "Batch stock updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getStocks = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stocks = await prisma.stock.findMany({
      include: { product: true, supplier: true },
    });
    res.status(200).json(stocks);
  } catch (error) {
    next(error);
  }
};
