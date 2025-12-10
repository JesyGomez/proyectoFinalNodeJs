export const notFoundMiddleware = (req, res, next) => {
    res.status(404).json({ 
        success: false, 
        message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
        errorCode: 404
    });
};