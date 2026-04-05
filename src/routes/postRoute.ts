import { Router } from "express";
import {
  createPost,
  getPosts,
  getPostComments,
  getCommentsSummary,
  getCommentsCountPerPost,
  getPostById,
  updatePost,
  deletePost,
  createComment,
} from "../controllers/postController";

const router = Router();

router.post("/", createPost);
router.get("/", getPosts);
router.get("/comments/:id", getPostComments);
router.get("/comments/summary", getCommentsSummary);
router.get("/comments/count", getCommentsCountPerPost);
router.post("/comments", createComment);
router.get("/:id", getPostById);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

export default router;
