import express from "express";
import Product from "../models/product.model.js";
import Cart from "../models/cart.model.js";

const viewsRouter = express.Router();

viewsRouter.get("/", (req, res) => {
  res.redirect("/products");
});

viewsRouter.get("/products", async (req, res) => {
  try {
    const { limit = 5, page = 1 } = req.query;

    const productsData = await Product.paginate(
      {},
      { limit, page, lean: true }
    );

    const links = [];

    for (let i = 1; i <= productsData.totalPages; i++) {
      links.push({
        text: i,
        link: `/products?page=${i}&limit=${limit}`
      });
    }

    res.render("home", {
      products: productsData.docs,
      links
    });
  } catch (error) {
    console.error(error);
    res.status(500).render("error", {
      message: "Error al cargar los productos"
    });
  }
});

viewsRouter.get("/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;

    const product = await Product.findById(pid).lean();

    if (!product) {
      return res.status(404).render("error", {
        message: "Producto no encontrado"
      });
    }

    res.render("productDetail", { product });
  } catch (error) {
    console.error(error);
    res.status(500).render("error", {
      message: "Error al cargar el producto"
    });
  }
});

viewsRouter.get("/carts/:cid", async (req, res) => {
  try {
    const { cid } = req.params;

    const cart = await Cart.findById(cid)
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).render("error", {
        message: "Carrito no encontrado"
      });
    }

    res.render("cart", {
      products: cart.products
    });
  } catch (error) {
    console.error(error);
    res.status(500).render("error", {
      message: "Error al cargar el carrito"
    });
  }
});

export default viewsRouter;