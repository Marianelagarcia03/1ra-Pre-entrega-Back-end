import express from "express";
import {createCart, getCartById, addProductToCart, deleteProductFromCart, clearCart} from "../controllers/cart.controller.js";

const cartsRouter = express.Router();

cartsRouter.post("/", createCart);
cartsRouter.get("/:cid", getCartById);
cartsRouter.post("/:cid/products/:pid", addProductToCart);
cartsRouter.delete("/:cid/products/:pid", deleteProductFromCart);
cartsRouter.delete("/:cid", clearCart);

export default cartsRouter;
