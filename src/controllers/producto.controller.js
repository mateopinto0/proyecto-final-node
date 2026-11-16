import { createProduct, deleteProduct, getProductById, getProducts } from "../services/producto.service.js";

export const obtenerProductos = async (req, res) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

export const obtenerProductoPorId = async (req, res) => {
    const { id } = req.params;
    try{
        const product = await getProductById(id);
        res.json(product);
    }catch(error){
        console.error("Error al obtener producto por ID:", error);
        res.status(404).json({ error: "Producto no encontrado" });
    }
}

export const crearProducto = async (req, res) => {
    const { name, price } = req.body;

    try {
        const newProduct = await createProduct({ name, price });
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Error al crear producto:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}

export const eliminarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        await deleteProduct(id);
        res.status(204).send();
    } catch (error) {
        console.error("Error al eliminar producto:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
}