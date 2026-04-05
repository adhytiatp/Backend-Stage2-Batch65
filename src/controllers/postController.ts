import { Request, Response } from "express";
import prisma from "../prisma/client";

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, authorId } = req.body;
    const post = await prisma.post.create({
      data: { title, content, authorId: Number(authorId) },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: "Failed to create post" });
  }
};

export const getPosts = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.query;

    const where: any = {};
    if (categoryId) {
      where.categoryId = Number(categoryId);
    }

    const posts = await prisma.post.findMany({
      where,
      include: {
        category: true,
        _count: {
          select: { comments: true },
        },
      },
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

export const getPostComments = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { page, limit } = req.query;

    const pageNumber = Number(page) || 1;
    const pageSize = Number(limit) || 5;
    const skip = (pageNumber - 1) * pageSize;

    const [comments, totalItems] = await Promise.all([
      prisma.comment.findMany({
        where: { postId: Number(id) },
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.comment.count({
        where: { postId: Number(id) },
      }),
    ]);

    res.status(200).json({
      data: comments,
      meta: {
        totalItems,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(totalItems / pageSize),
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
};

export const createComment = async (req: Request, res: Response) => {
  try {
    const { postId, content, authorId } = req.body;
    const comment = await prisma.comment.create({
      data: {
        content: content,
        postId: Number(postId),
        authorId: Number(authorId), // Pastikan ini diubah ke Number
      },
    });
    res.status(201).json(comment);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: "Failed to create comment" });
  }
};

export const getCommentsSummary = async (req: Request, res: Response) => {
  try {
    const { page, limit, minComments } = req.query;

    const pageNumber = Number(page) || 1;
    const pageSize = Number(limit) || 10;
    const skip = (pageNumber - 1) * pageSize;

    const minCommentsCount = Number(minComments) || 0;

    const queryOptions: any = {
      by: ["postId"],
      _count: {
        _all: true,
      },
      skip,
      take: pageSize,
      orderBy: {
        _count: {
          postId: "desc",
        },
      },
    };

    if (minCommentsCount > 0) {
      queryOptions.having = {
        postId: {
          _count: {
            gt: minCommentsCount,
          },
        },
      };
    }

    const summary = await prisma.comment.groupBy(queryOptions);

    res.status(200).json({
      data: summary.map((item) => ({
        postId: item.postId,
        commentsCount: (item._count as any)._all,
      })),
      meta: {
        page: pageNumber,
        limit: pageSize,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch comments summary" });
  }
};

export const getCommentsCountPerPost = async (req: Request, res: Response) => {
  try {
    const summary = await prisma.comment.groupBy({
      by: ["postId"],
      _count: {
        _all: true,
      },
      orderBy: {
        postId: "asc",
      },
    });

    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ error: "Failed to count comments per post" });
  }
};

export const getPostById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
      include: { author: true },
    });
    if (!post) return res.status(404).json({ error: "Post tidak ditemukan" });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch post" });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;
    const post = await prisma.post.update({
      where: { id: Number(id) },
      data: { title, content, published },
    });
    res.status(200).json(post);
  } catch (error) {
    res.status(400).json({ error: "Failed to update post" });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.post.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Post berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ error: "Failed to delete post" });
  }
};
