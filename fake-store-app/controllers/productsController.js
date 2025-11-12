import fetch from "node-fetch";
import { getCache, setCache } from "../utils/cache.js";

export const getProducts = async (req, res) => {
  const cached = getCache("products");
  if (cached) {
    return res.json(cached);
  }

  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();

    setCache("products", products, 5 * 60_000);
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};