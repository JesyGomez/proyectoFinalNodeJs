import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRATION = '3h';

const authenticateUser = async (username, password) => {
  if (username === 'admin' && password === '123456') {
    const payload = {
      id: 'user-001',
      username: username,
      role: 'administrator'
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });

    return `Bearer ${token}`;
  }

  const error = new Error(
    'Credenciales inválidas (usuario o contraseña incorrecta).'
  );
  error.statusCode = 401;
  throw error;
};

export default {
  authenticateUser
};
