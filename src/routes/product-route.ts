import express from "express";
import {
  getProducts,
  createProducts,
  getProduct,
} from "../controllers/product-controller";

const router = express.Router();

router.get("/products", getProducts);
router.get("/product/:id", getProduct);
router.post("/products", createProducts);

export default router;
