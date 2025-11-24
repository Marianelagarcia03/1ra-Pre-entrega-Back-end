import fs from "fs/promises"
import crypto from "crypto";

class ProductManager {

    constructor(pathFile){
        this.pathFile = pathFile
    }

    generateNewId() {
    return crypto.randomUUID();
}

async getProducts(){
    try {
        const fileData = await fs.readFile (this.pathFile, "utf-8")
        const Products = JSON.parse (fileData);

        return Products
        
    } catch (error) {
        throw new Error("Error al cargar los productos: " + error.message);
    }
}

async saveProducts(products) {
        try {
            await fs.writeFile(this.pathFile, JSON.stringify(products, null, 2),"utf-8");
        
        } catch (error) {
            throw new Error("Error al guardar productos: " + error.message);
        }
    }

async getProductById (pid){
    try {
        const products = await this.getProducts();
        const product = products.find((p)=> p.id === pid);

        return product || null
    } catch (error) {
        throw new Error ("Error al buscar producto por ID: " + error.message);
    }
}

async addProduct(newProduct){
    try {
        const Products = await this.getProducts();

        const newID = this.generateNewId()
        const Product = {id : newID , ...newProduct};
        Products.push(Product);

        await this.saveProducts(Products);
        return Products;
    } catch (error) {
        throw new Error("Error al añadir nuevo producto: " + error.message);
    }
}


async setProductById(pid, updates){
    try {
        const products = await this.getProducts();
        
        const indexProduct = products.findIndex  ((product)=> product.id === pid) 
    if (indexProduct === -1) throw new Error("Producto inexistente");
    products[indexProduct] = {...products[indexProduct], ...updates}

    await this.saveProducts(products)
    return products[indexProduct];
    } catch (error) {throw new Error("Error al actualizar producto: " + error.message);    
    }
}

async deleteProductById(pid){
    try {
        const products = await this.getProducts();
        const filteredProducts = products.filter((product)=> product.id !== pid)
        await this.saveProducts(filteredProducts)
        return filteredProducts;
    } catch (error) {
        throw new Error("Error al eliminar producto:" + error.message);      
}
}
}

export default ProductManager