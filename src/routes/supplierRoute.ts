import { Router } from "express";
import {
  createSupplier,
  getsuppliers,
} from "../controllers/supplierController";

const router = Router();

router.post("/", createSupplier);
router.get("/", getsuppliers);

export default router;
