// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

// Проверка, что пользователь авторизован
const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = decoded.id;
      req.userRole = decoded.role;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Не авторизован' });
    }
  }
  
  if (!token) {
    return res.status(401).json({ error: 'Нет токена' });
  }
};

// Проверка, что пользователь админ
const admin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Доступ запрещён. Только для администратора.' });
  }
  next();
};

module.exports = { protect, admin };