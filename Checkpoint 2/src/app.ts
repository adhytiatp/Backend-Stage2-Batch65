import express from "express";
import userRoutes from "./routes/userRoute";
import postRoutes from "./routes/postRoute";
import productRoutes from "./routes/productRoute";
import orderRoutes from "./routes/orderRoute";
import pointRoutes from "./routes/pointRoute";
import stockRoutes from "./routes/stockRoute";
import supplierRoutes from "./routes/supplierRoute";
import { errorHandler } from "./middlewares/errorMiddleware";
import authRoutes from "./routes/authRoute";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

const app = express();

const corsOptions = {
  origin: process.env.ALLOWED_ORIGIN || "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    status: "error",
    message: "Too many requests from this IP, please try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/points", pointRoutes);
app.use("/api/stocks", stockRoutes);
app.use("/api/suppliers", supplierRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
