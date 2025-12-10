import AuthService from '../services/auth.service.js';

const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ success: false, message: "Usuario y contraseña son requeridos." });
    }

    const bearerToken = await AuthService.authenticateUser(username, password);

    res.status(200).json({ 
        success: true, 
        message: 'Autenticación exitosa', 
        token: bearerToken 
    });
});

export {
    login
};