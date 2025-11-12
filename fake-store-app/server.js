import express from "express";
import path from "path";
import productsRoutes from "./routes/products.js";

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static(path.join(path.resolve(), "public")));

// Use products routes
app.use("/api/products", productsRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});