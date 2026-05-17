const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Master = require('./models/Master');
const Service = require('./models/Service');
const Admin = require('./models/Admin');

const masters = [
  {
    name: 'Анна Ветрова',
    experience: 8,
    specialization: ['стрижка кошек', 'гигиена'],
    description: 'Эксперт по кошкам с 8-летним опытом'
  },
  {
    name: 'Дмитрий Соколов',
    experience: 5,
    specialization: ['стрижка собак', 'груминг крупных пород'],
    description: 'Специалист по собакам крупных пород'
  }
];

const services = [
  { name: 'Стрижка кошки', price: 1500, duration: 60, category: 'стрижка', isPopular: true },
  { name: 'Стрижка собаки (мелкая)', price: 2000, duration: 90, category: 'стрижка', isPopular: true },
  { name: 'Стрижка собаки (крупная)', price: 3500, duration: 120, category: 'стрижка' },
  { name: 'Гигиеническая чистка ушей', price: 500, duration: 20, category: 'гигиена' },
  { name: 'Комплекс (стрижка + купание)', price: 3000, duration: 120, category: 'комплекс', isPopular: true }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Подключено к MongoDB');

    // Очищаем коллекции
    await Master.deleteMany({});
    await Service.deleteMany({});
    await Admin.deleteMany({});

    console.log('Старые данные удалены');

    // Добавляем мастеров
    await Master.insertMany(masters);
    console.log('✅ Мастера добавлены');

    // Добавляем услуги
    await Service.insertMany(services);
    console.log('✅ Услуги добавлены');

    // Добавляем админа
    await Admin.create({
      username: 'admin',
      password: 'admin123',
      email: 'admin@grooming.ru'
    });
    console.log('✅ Админ создан (логин: admin, пароль: admin123)');

    console.log('🎉 База данных заполнена!');
    process.exit(0);
  } catch (error) {
    console.error('Ошибка:', error);
    process.exit(1);
  }
}

seed();