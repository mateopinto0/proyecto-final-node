import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authRoutes from "./src/routes/auth.routes.js";
import productoRoutes from "./src/routes/producto.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use("/auth", authRoutes);
app.use("/api/products", productoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

export default app;