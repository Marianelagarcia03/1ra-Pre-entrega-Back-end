import express from "express";
import ProductManager from "./productManager.js";
import { engine } from "express-handlebars";
import viewsRouter from "./routes/views.router.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import { Server } from "socket.io";

const server = express();
const productManager = new ProductManager("./src/products.json");

server.use(express.json());
server.use(express.static("public"));

server.engine("handlebars", engine());
server.set("view engine", "handlebars");
server.set("views", "./src/views");

server.use("/", viewsRouter);
server.use("/api/products", productsRouter);
server.use("/api/carts", cartsRouter);

const httpServer = server.listen(8080, () => {
  console.log("Servidor iniciado en puerto 8080");
});

const io = new Server(httpServer);

io.on("connection", async (socket) => {
  console.log("Cliente conectado");

  const products = await productManager.getProducts();
  socket.emit("products", products);

  socket.on("newProduct", async (productData) => {
    await productManager.addProduct(productData);
    const updatedProducts = await productManager.getProducts();
    io.emit("products", updatedProducts);
  });

  socket.on("deleteProduct", async (productId) => {
    await productManager.deleteProductById(productId);
    const updatedProducts = await productManager.getProducts();
    io.emit("products", updatedProducts);
  });
});

export { io };
