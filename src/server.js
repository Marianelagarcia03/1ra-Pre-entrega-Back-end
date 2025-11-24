import express from "express";
import ProductManager from "./productManager.js";
import CartManager from "./cartManager.js";

const server = express ();
server.use(express.json());

const cartManager = new CartManager()
const productManager = new ProductManager ("./src/products.json");

//Endpoints products

server.get ("/", (req, res)=> {
    res.json ({ message: "API funcionando correctamente"});
});

server.get("/api/products", async (req, res)=> {
    try {
        const products = await productManager.getProducts();

        res.status(200).json({ message: "Lista de productos actualizada", products});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

server.get("/api/products/:pid", async(req, res)=> {
    try {
        const pid = req.params.pid;
        const product = await productManager.getProductById(pid);
        
        if (!product){
            return res.status(404).json({message: "Producto no encontrado"});
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

server.delete("/api/products/:pid", async (req, res)=>{
    try {
        const pid = req.params.pid;

        const products = await productManager.deleteProductById(pid);
        res.status(200).json({message: "Producto eliminado con exito", products});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

server.post("/api/products", async(req, res)=> {
    try {
    const newProduct = req.body;

    const products = await productManager.addProduct(newProduct);
    res.status(201).json({ message: "Producto añadido", products });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
});

server.put("/api/products/:pid", async(req, res)=> {
    try {
    const pid = req.params.pid;
    const updates = req.body;

    const products = await productManager.setProductById(pid, updates);
    res.status(200).json({ message: "Producto actualizado", products });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
});

//Endpoints carts

server.post("/api/carts", async (req, res)=>{
    const carts = await cartManager.addCart();
    res.status(201).json({carts, message:"nuevo carrito creado"});
});

server.get("/api/carts/:cid", async (req, res)=>{
try {
    const cid = parseInt(req.params.cid);
    const products = await cartManager.getProductsInCartByID(cid);
    res.status(200).json(products);
} catch (error) {
    res.status(500).json({ message: error.message });
}
});

server.post("/api/carts/:cid/product/:pid", async (req, res)=>{
try {
    const cid = parseInt(req.params.cid);
    const pid = req.params.pid;
    const quantity = req.body.quantity;

    const carts = await cartManager.addProductInCart(cid, pid, quantity);
    res.status(200).json({ carts, message: "Nuevo producto añadido con exito" });
} catch (error) {
    res.status(500).json({ message: error.message });
}
});

server.listen (8080, () => {
console.log ("servidor iniciado en el puerto 8080");
});


