import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";
import { authenticateJWT, authorizeRole } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authenticateJWT, authorizeRole("ADMIN"), createProduct);
router.get("/", authenticateJWT, getProducts);
router.get("/:id", authenticateJWT, getProductById);
router.put("/:id", authenticateJWT, authorizeRole("ADMIN"), updateProduct);
router.delete("/:id", authenticateJWT, authorizeRole("ADMIN"), deleteProduct);

export default router;
