import { Request, Response } from "express";
import { products, Product } from "../models/product-model";

export const getProducts = (req: Request, res: Response) => {
  res.json(products);
};

export const createProduct = (req: Request, res: Response) => {
  const newProduct: Product = { id: Date.now().toString(), ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

export const deleteProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);

  if (index !== -1) {
    products.splice(index, 1);
    res.json({ message: `Produk dengan ID ${id} berhasil dibuang!` });
  } else {
    res.status(404).json({ message: "Barang gak ada, mau hapus apa?" });
  }
};

export const updateProduct = (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;

  const index = products.findIndex((p) => p.id === id);

  if (index !== -1) {
    const product = products[index]!;
    products[index] = {
      id: product.id,
      name: name ?? product.name,
      price: price ?? product.price,
      stock: stock ?? product.stock,
    };

    res.json({
      message: "Produk berhasil diperbarui",
      data: products[index],
    });
  } else {
    res.status(404).json({ message: "Produk tidak ditemukan" });
  }
};
