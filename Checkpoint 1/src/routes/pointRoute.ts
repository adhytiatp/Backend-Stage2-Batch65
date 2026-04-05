import { Router } from "express";
import { transferPoints } from "../controllers/pointController";

const router = Router();

router.post("/", transferPoints);

export default router;
