import express from "express";
import router from "./routes/product-route";

const app = express();

app.use(express.json());
app.use("/api", router);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
