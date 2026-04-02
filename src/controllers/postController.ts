import { Request, Response } from "express";
import prisma from "../connections/client";

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, authorId } = req.body;
    const post = await prisma.post.create({
      data: { title, content, authorId: Number(authorId) },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: "Gagal membuat post" });
  }
};

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({ include: { author: true } });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: "Gagal mengambil data posts" });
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
    res.status(500).json({ error: "Gagal mengambil data post" });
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
    res.status(400).json({ error: "Gagal update post" });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.post.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Post berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ error: "Gagal menghapus post" });
  }
};
