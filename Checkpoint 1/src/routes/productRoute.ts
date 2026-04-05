import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";
import { authenticateJWT, authorizeRole } from "../middlewares/authMiddleware";
import { validate } from "../middlewares/validateMiddleware";
import { productSchema } from "../validators/productValidator";

const router = Router();

router.post(
  "/add",
  authenticateJWT,
  authorizeRole("ADMIN", "SUPPLIER"),
  validate(productSchema),
  createProduct,
);
router.get("/", authenticateJWT, getProducts);
router.get("/:id", authenticateJWT, getProductById);
router.put("/:id", authenticateJWT, authorizeRole("ADMIN"), updateProduct);
router.delete("/:id", authenticateJWT, authorizeRole("ADMIN"), deleteProduct);

export default router;
