const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');

dotenv.config();

// Подключаем модели
const Service = require('./models/Service');
const Master = require('./models/Master');
const Appointment = require('./models/Appointment');
const Review = require('./models/Review');
const User = require('./models/User');

// Подключаем маршруты авторизации
const authRoutes = require('./routes/auth');

// Подключаем middleware
const { protect, admin } = require('./middleware/auth');

const app = express();

// Лимит запросов (защита от спама)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 10, // максимум 10 запросов с одного IP
  message: { error: 'Слишком много запросов. Подождите 15 минут.' }
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Подключение к MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB подключена'))
  .catch((err) => console.log('❌ Ошибка MongoDB:', err));

// ===== ПУБЛИЧНЫЕ МАРШРУТЫ =====

// Авторизация
app.use('/api/auth', authRoutes);

// Получить все услуги
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить всех мастеров
app.get('/api/masters', async (req, res) => {
  try {
    const masters = await Master.find({ isActive: true });
    res.json(masters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить свободное время для мастера и даты
app.get('/api/available-times', async (req, res) => {
  try {
    const { masterId, date } = req.query;
    
    if (!masterId || !date) {
      return res.status(400).json({ error: 'Укажите мастера и дату' });
    }
    
    // Все возможные часы работы
    const allHours = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
    
    // Получаем уже занятые часы
    const startDate = new Date(date);
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 1);
    
    const booked = await Appointment.find({
      master: masterId,
      date: { $gte: startDate, $lt: endDate },
      status: { $ne: 'cancelled' }
    }).select('time');
    
    const bookedHours = booked.map(b => b.time);
    const availableHours = allHours.filter(h => !bookedHours.includes(h));
    
    res.json({ available: availableHours });
  } catch (error) {
    console.error('Ошибка:', error);
    res.status(500).json({ error: error.message });
  }
});

// Создать запись (с валидацией и лимитом)
app.post('/api/appointments', limiter, [
  body('name').notEmpty().withMessage('Имя обязательно').isLength({ min: 2 }).withMessage('Имя минимум 2 символа'),
  body('phone').notEmpty().withMessage('Телефон обязателен'),
  body('petName').notEmpty().withMessage('Кличка питомца обязательна'),
  body('serviceId').notEmpty().withMessage('Выберите услугу'),
  body('masterId').notEmpty().withMessage('Выберите мастера'),
  body('date').notEmpty().withMessage('Выберите дату'),
  body('time').notEmpty().withMessage('Выберите время')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const { serviceId, masterId, date, time, petName, notes, userId } = req.body;
    
    // Проверка, не занято ли время
    const existing = await Appointment.findOne({ 
      master: masterId, 
      date: new Date(date), 
      time 
    });
    
    if (existing) {
      return res.status(400).json({ error: 'Это время уже занято, выберите другое' });
    }
    
    const appointment = new Appointment({
      user: userId || null,
      master: masterId,
      service: serviceId,
      date: new Date(date),
      time,
      petName,
      notes,
      status: 'pending'
    });
    
    await appointment.save();
    res.json({ success: true, message: 'Запись создана!' });
  } catch (error) {
    console.error('Ошибка создания записи:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Получить записи пользователя (для личного кабинета)
app.get('/api/appointments/user/:userId', async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.params.userId })
      .populate('master')
      .populate('service');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===== ОТЗЫВЫ =====

// Получить все одобренные отзывы (для сайта)
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Review.find({ isModerated: true })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Добавить отзыв (доступно авторизованным пользователям)
app.post('/api/reviews', protect, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Оценка от 1 до 5'),
  body('text').notEmpty().withMessage('Текст отзыва обязателен').isLength({ max: 1000 }).withMessage('Не более 1000 символов')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  try {
    const { rating, text, masterId } = req.body;
    
    const review = new Review({
      user: req.userId,
      master: masterId || null,
      rating,
      text,
      isModerated: false
    });
    
    await review.save();
    res.json({ success: true, message: 'Спасибо за отзыв! Он появится после проверки.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Тестовый маршрут
app.get('/api/test', (req, res) => {
  res.json({ message: 'Сервер работает!' });
});

// ===== АДМИН МАРШРУТЫ =====

// Получить все записи
app.get('/api/admin/appointments', protect, admin, async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('user', 'name email phone')
      .populate('master')
      .populate('service')
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Обновить статус записи
app.put('/api/admin/appointments/:id', protect, admin, async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Добавить услугу
app.post('/api/admin/services', protect, admin, [
  body('name').notEmpty().withMessage('Название обязательно'),
  body('price').isNumeric().withMessage('Цена должна быть числом')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  
  try {
    const service = new Service(req.body);
    await service.save();
    res.json({ success: true, service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Редактировать услугу
app.put('/api/admin/services/:id', protect, admin, async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Удалить услугу
app.delete('/api/admin/services/:id', protect, admin, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Добавить мастера
app.post('/api/admin/masters', protect, admin, async (req, res) => {
  try {
    const master = new Master(req.body);
    await master.save();
    res.json({ success: true, master });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Редактировать мастера
app.put('/api/admin/masters/:id', protect, admin, async (req, res) => {
  try {
    const master = await Master.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, master });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Удалить мастера
app.delete('/api/admin/masters/:id', protect, admin, async (req, res) => {
  try {
    await Master.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить всех пользователей (для админа)
app.get('/api/admin/users', protect, admin, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Обновить роль пользователя (админ)
app.put('/api/admin/users/:id/role', protect, admin, async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Некорректная роль' });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Удалить пользователя (админ)
app.delete('/api/admin/users/:id', protect, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Получить все отзывы (для админа)
app.get('/api/admin/reviews', protect, admin, async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('user', 'name email')
      .populate('master', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Одобрить отзыв (админ)
app.put('/api/admin/reviews/:id/moderate', protect, admin, async (req, res) => {
  try {
    const { isModerated } = req.body;
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isModerated },
      { new: true }
    );
    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Удалить отзыв (админ)
app.delete('/api/admin/reviews/:id', protect, admin, async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});