import request from "supertest";
import express from "express";
import productsRoutes from "../routes/products.js";

const app = express();
app.use("/api/products", productsRoutes);

describe("GET /api/products", () => {
  it("should return an array of products", async () => {
    const response = await request(app).get("/api/products");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    const product = response.body[0];
    expect(product).toHaveProperty("id");
    expect(product).toHaveProperty("title");
    expect(product).toHaveProperty("category");
  });

  it("should return cached data on second request", async () => {
    const first = await request(app).get("/api/products");
    const second = await request(app).get("/api/products");
    expect(second.body).toEqual(first.body);
  });
});