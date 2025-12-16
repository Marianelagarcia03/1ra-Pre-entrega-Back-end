import { Router } from "express";
import CartManager from "../cartManager.js";

const router = Router();
const cartManager = new CartManager("./src/carts.json");

//Endpoints

router.post("/api/carts", async (req, res) => {
  const carts = await cartManager.addCart();
  res.status(201).json({ carts, message: "nuevo carrito creado" });
});

router.get("/api/carts/:cid", async (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    const products = await cartManager.getProductsInCartByID(cid);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/api/carts/:cid/product/:pid", async (req, res) => {
  try {
    const cid = parseInt(req.params.cid);
    const pid = req.params.pid;
    const quantity = req.body.quantity;

    const carts = await cartManager.addProductInCart(cid, pid, quantity);
    res
      .status(200)
      .json({ carts, message: "Nuevo producto añadido con exito" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
