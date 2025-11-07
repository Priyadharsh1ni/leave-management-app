const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers['authorization'];

        if (!token) {
            return res.status(401).json({ message: 'Unauthorized - No token provided' });
        }

        const tokenParts = token.split(' ');
        
        if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
            return res.status(401).json({ message: 'Unauthorized - Invalid token format' });
        }

        const decode = tokenParts[1];
        const verify = jwt.verify(decode, 'aa-bb-cc');
        
        req.user = {
            id: verify.id,
            email: verify.email,
            role: verify.role
        };
        
        next();
    } catch (err) {
        if (err.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: 'Unauthorized - Invalid token' });
        }
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Unauthorized - Token expired' });
        }
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = authMiddleware;