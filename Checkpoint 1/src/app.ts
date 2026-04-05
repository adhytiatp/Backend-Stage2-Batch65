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

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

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
