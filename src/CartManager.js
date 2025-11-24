import fs from "fs/promises";

class CartManager{
    constructor(){
        this.path = "./src/carts.json";
    }

    generateNewId (carts){
        if(carts.length > 0){
            return carts [carts.length -1].id + 1;
        }
        else {
            return 1;
        }
    }

    async getCarts() {
        const data = await fs.readFile(this.path, "utf-8");
        return JSON.parse(data);
    }

    async saveCarts(carts) {
        await fs.writeFile(this.path, JSON.stringify(carts, null, 2), "utf-8");
    }

    addCart = async ()=> {
        const carts = await this.getCarts();

        const id = this.generateNewId(carts);
        carts.push ({id, products: []
        })

        await this.saveCarts(carts)
        return carts;
    }

    addProductInCart = async (cid, pid, quantity)=> {
        const carts = await this.getCarts();

        const cart = carts.find(c => c.id === cid);
        if (!cart) throw new Error("Carrito no encontrado");

        const existingProduct = cart.products.find(p => p.id === pid);

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.products.push({ id: pid, quantity });
        }

        await this.saveCarts(carts);
        return carts;
    }
    
    getProductsInCartByID = async (cid) => {
        const carts = await this.getCarts();

    const cart = carts.find ((cartData)=> cartData.id == cid);
    if (!cart) throw new Error ("Carrito no encontrado");
    return cart.products;
    }
};
    
export default CartManager;
