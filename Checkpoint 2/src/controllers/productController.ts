import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock } = req.body;
    const product = await prisma.product.create({
      data: { name, description, price: Number(price), stock: Number(stock) },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: "Failed to create product" });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const {
      minPrice,
      maxPrice,
      minStock,
      maxStock,
      sortBy,
      sortOrder,
      page,
      limit,
    } = req.query;

    const pageNumber = Number(page) || 1;
    const pageSize = Number(limit) || 10;
    const skip = (pageNumber - 1) * pageSize;
    const take = pageSize;

    const where: any = {};
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }
    if (minStock || maxStock) {
      where.stock = {};
      if (minStock) where.stock.gte = Number(minStock);
      if (maxStock) where.stock.lte = Number(maxStock);
    }

    const orderBy: any = {};
    if (sortBy === "price" || sortBy === "stock") {
      orderBy[sortBy] = sortOrder === "desc" ? "desc" : "asc";
    } else {
      orderBy.id = "asc";
    }

    const [products, totalItems] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take,
      }),
      prisma.product.count({ where }),
    ]);

    res.status(200).json({
      data: products,
      meta: {
        totalItems,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(totalItems / pageSize),
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve products" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve product data" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;
    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: { name, description, price: Number(price), stock: Number(stock) },
    });
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ error: "Failed to update product" });
  }
};

export const uploadProductPicture = async (req: any, res: Response) => {
  try {
    const { productId } = req.body;

    if (!productId)
      return res.status(400).json({ error: "Product ID is required" });
    if (!req.file)
      return res
        .status(400)
        .json({ error: "Please select an image file to upload" });

    const imageUrl = `/uploads/products/${req.file.filename}`;

    await prisma.product.update({
      where: { id: Number(productId) },
      data: { imageUrl: imageUrl },
    });

    res.status(200).json({
      message: "Product image uploaded successfully",
      imageUrl: imageUrl,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to upload product image" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({
      where: { id: Number(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: "Failed to delete product" });
  }
};
