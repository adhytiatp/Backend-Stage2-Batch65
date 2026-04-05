import { NextFunction, Request, Response } from "express";
import prisma from "../prisma/client";
import bcrypt from "bcrypt";
import { uploadProfile } from "../middlewares/uploadMiddleware";
import { authenticateJWT } from "../middlewares/authMiddleware";
import router from "../routes/authRoute";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, name, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: "USER",
      },
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: "Failed to create user" });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({ include: { posts: true } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { posts: true },
    });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { email, name } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { email, name },
    });
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ error: "Failed to update user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "User successfully deleted" });
  } catch (error) {
    res.status(400).json({ error: "Failed to delete user" });
  }
};

export const uploadProfilePicture = async (req: any, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Please select a file to upload" });
    }

    const userId = req.user.id;
    const imageUrl = `/uploads/profiles/${req.file.filename}`;

    await prisma.user.update({
      where: { id: userId },
      data: { profilePicture: imageUrl },
    });

    res.status(200).json({
      message: "Profile picture successfully updated",
      imageUrl: imageUrl,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to process upload" });
  }
};
