import express from "express";
import userRoutes from "./routes/userRoute";
import postRoutes from "./routes/postRoute";
import productRoutes from "./routes/productRoute";
import orderRoutes from "./routes/orderRoute";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
