import { Router } from "express";
import { crearProducto, eliminarProducto, obtenerProductoPorId, obtenerProductos } from "../controllers/producto.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", obtenerProductos);
router.get('/:id',obtenerProductoPorId);
router.post('/create', verifyToken, crearProducto);
router.delete('/:id', verifyToken, eliminarProducto);
export default router;