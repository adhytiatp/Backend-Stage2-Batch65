import { Router } from "express";
import { updateBatchStock, getStocks } from "../controllers/stockController";

const router = Router();

router.get("/", getStocks);
router.put("/batch", updateBatchStock);

export default router;
