import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import { throwHttpError } from "../utils/httpError.js";

export const createCart = async (req, res, next) => {
  try {
    const cart = await Cart.create({});
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

export const addProductToCart = async (req, res, next) => {
  try {
    const { cid, pid } = req.params;
    const { quantity = 1 } = req.body;

    const cart = await Cart.findById(cid);
    if (!cart) throwHttpError("Carrito no encontrado", 404);

    const product = await Product.findById(pid);
    if (!product) throwHttpError("Producto no encontrado", 404);

    const productInCart = cart.products.find(
      p => p.product.toString() === pid
    );

    if (productInCart) {
      productInCart.quantity += quantity;
    } else {
      cart.products.push({ product: pid, quantity });
    }

    await cart.save();

    res.status(200).json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

export const getCartById = async (req, res, next) => {
  try {
    const { cid } = req.params;

    const cart = await Cart.findById(cid).populate("products.product");
    if (!cart) throwHttpError("Carrito no encontrado", 404);

    res.status(200).json({ status: "success", payload: cart.products });
  } catch (error) {
    next(error);
  }
};

export const deleteProductFromCart = async (req, res, next) => {
  try {
    const { cid, pid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) throwHttpError("Carrito no encontrado", 404);

    cart.products = cart.products.filter(
      item => item.product.toString() !== pid
    );

    await cart.save();

    res.status(200).json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    const { cid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) throwHttpError("Carrito no encontrado", 404);

    cart.products = [];
    await cart.save();

    res.status(200).json({ status: "success", payload: cart });
  } catch (error) {
    next(error);
  }
};