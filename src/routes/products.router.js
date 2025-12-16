import express from "express";
import ProductManager from "../productManager.js";

const productsRouter = express.Router();
const productManager = new ProductManager("./src/products.json");

//Endpoints

productsRouter.get("/", async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

productsRouter.get("/api/products", async (req, res) => {
  try {
    const products = await productManager.getProducts();

    res
      .status(200)
      .json({ message: "Lista de productos actualizada", products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productsRouter.get("/api/products/:pid", async (req, res) => {
  try {
    const pid = req.params.pid;
    const product = await productManager.getProductById(pid);

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productsRouter.delete("/api/products/:pid", async (req, res) => {
  try {
    const pid = req.params.pid;

    const products = await productManager.deleteProductById(pid);
    res.status(200).json({ message: "Producto eliminado con exito", products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productsRouter.post("/api/products", async (req, res) => {
  try {
    const newProduct = req.body;

    const products = await productManager.addProduct(newProduct);
    res.status(201).json({ message: "Producto añadido", products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

productsRouter.put("/api/products/:pid", async (req, res) => {
  try {
    const pid = req.params.pid;
    const updates = req.body;

    const products = await productManager.setProductById(pid, updates);
    res.status(200).json({ message: "Producto actualizado", products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
export default productsRouter;
