import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

// Middleware de autenticación para proteger rutas
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message:
        'Acceso denegado. No se proporcionó token o formato incorrecto (Bearer Token).',
      errorCode: 401
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: 'Token inválido o expirado.',
      errorCode: 403
    });
  }
};

export default authMiddleware;
