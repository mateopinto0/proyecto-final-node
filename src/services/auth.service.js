import jwt from "jsonwebtoken";

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const loginUser = async ({ email, password } = {}) => {
  if (!email || !password) {
    throw createHttpError("Email y password requeridos", 400);
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminEmail || !adminPassword || !jwtSecret) {
    throw createHttpError("Configuración de autenticación incompleta en el servidor", 500);
  }

  if (email !== adminEmail || password !== adminPassword) {
    throw createHttpError("Credenciales inválidas", 401);
  }

  const token = jwt.sign(
    { email, role: "admin" },
    jwtSecret,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );

  return { token, tokenType: "Bearer" };
};
