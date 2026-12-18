
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productsContainer = require("./cosmos");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ShopLite Backend API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "ShopLite API is working"
  });
});

// Get all products from Cosmos DB
app.get("/api/products", async (req, res) => {
  try {
    const { resources } = await productsContainer.items
      .query("SELECT * FROM c")
      .fetchAll();

    res.json(
  resources.map(({ id, name, category, price, inStock, sizes, color }) => ({
    id,
    name,
    category,
    price,
    inStock,
    ...(sizes && { sizes }),
    ...(color && { color })
  }))
);
  } catch (error) {
    console.error("Cosmos DB Error:", error.message);
    res.status(500).json({
      status: "error",
      message: "Unable to fetch products"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ShopLite API running on port ${PORT}`);
});
