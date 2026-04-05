import { Router } from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  uploadProfilePicture,
} from "../controllers/userController";
import { uploadProfile } from "../middlewares/uploadMiddleware";
import { authenticateJWT } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

router.post(
  "/upload-profile-picture",
  authenticateJWT,
  uploadProfile.single("image"),
  uploadProfilePicture,
);

export default router;
