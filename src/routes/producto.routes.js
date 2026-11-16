import { Router } from "express";
import { crearProducto, eliminarProducto, obtenerProductoPorId, obtenerProductos } from "../controllers/producto.controller.js";

const router = Router();

router.get("/", obtenerProductos);
router.get('/:id',obtenerProductoPorId);
router.post('/crear',crearProducto);
router.delete('/:id', eliminarProducto);
export default router;