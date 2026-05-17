import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPage() {
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newService, setNewService] = useState({ name: '', price: '', duration: '', description: '', category: 'стрижка' });
  
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const API_URL = 'http://localhost:5001';

  const isAdmin = user?.role === 'admin';

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchAppointments();
      fetchServices();
      fetchReviews();
      fetchUsers();
    }
  }, [isAdmin]);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/appointments`, axiosConfig);
      setAppointments(res.data);
    } catch (error) {
      console.error('Ошибка загрузки записей:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/services`);
      setServices(res.data);
    } catch (error) {
      console.error('Ошибка загрузки услуг:', error);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/reviews`, axiosConfig);
      setReviews(res.data);
    } catch (error) {
      console.error('Ошибка загрузки отзывов:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/admin/users`, axiosConfig);
      setUsers(res.data);
    } catch (error) {
      console.error('Ошибка загрузки пользователей:', error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_URL}/api/admin/appointments/${id}`, { status }, axiosConfig);
      fetchAppointments();
    } catch (error) {
      console.error('Ошибка обновления:', error);
    }
  };

  const moderateReview = async (id, isModerated) => {
    try {
      await axios.put(`${API_URL}/api/admin/reviews/${id}/moderate`, { isModerated }, axiosConfig);
      fetchReviews();
    } catch (error) {
      console.error('Ошибка модерации:', error);
    }
  };

  const deleteReview = async (id) => {
    if (window.confirm('Удалить отзыв?')) {
      try {
        await axios.delete(`${API_URL}/api/admin/reviews/${id}`, axiosConfig);
        fetchReviews();
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    }
  };

  const updateUserRole = async (id, role) => {
    try {
      await axios.put(`${API_URL}/api/admin/users/${id}/role`, { role }, axiosConfig);
      fetchUsers();
    } catch (error) {
      console.error('Ошибка обновления роли:', error);
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm('Удалить пользователя?')) {
      try {
        await axios.delete(`${API_URL}/api/admin/users/${id}`, axiosConfig);
        fetchUsers();
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    }
  };

  const addService = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/admin/services`, newService, axiosConfig);
      setNewService({ name: '', price: '', duration: '', description: '', category: 'стрижка' });
      fetchServices();
    } catch (error) {
      console.error('Ошибка добавления:', error);
    }
  };

  const deleteService = async (id) => {
    if (window.confirm('Удалить услугу?')) {
      try {
        await axios.delete(`${API_URL}/api/admin/services/${id}`, axiosConfig);
        fetchServices();
      } catch (error) {
        console.error('Ошибка удаления:', error);
      }
    }
  };

  if (!isAdmin) {
    return (
      <div style={{ background: '#faf6f0', minHeight: '100vh', padding: '60px 20px', textAlign: 'center' }}>
        <h2>⛔ Доступ запрещён</h2>
        <p>Только для администраторов</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#faf6f0', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', color: '#1a1a2e', marginBottom: '30px' }}>🔐 Панель администратора</h1>
        
        {/* Вкладки */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', borderBottom: '1px solid #ddd', paddingBottom: '10px', flexWrap: 'wrap' }}>
          <button onClick={() => setActiveTab('appointments')} style={{ background: activeTab === 'appointments' ? '#f5a3b7' : 'none', color: activeTab === 'appointments' ? '#1a1a2e' : '#666', padding: '10px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>📋 Записи</button>
          <button onClick={() => setActiveTab('services')} style={{ background: activeTab === 'services' ? '#f5a3b7' : 'none', color: activeTab === 'services' ? '#1a1a2e' : '#666', padding: '10px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>✂️ Услуги</button>
          <button onClick={() => setActiveTab('reviews')} style={{ background: activeTab === 'reviews' ? '#f5a3b7' : 'none', color: activeTab === 'reviews' ? '#1a1a2e' : '#666', padding: '10px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>💬 Отзывы</button>
          <button onClick={() => setActiveTab('users')} style={{ background: activeTab === 'users' ? '#f5a3b7' : 'none', color: activeTab === 'users' ? '#1a1a2e' : '#666', padding: '10px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>👥 Пользователи</button>
        </div>

        {/* Записи */}
        {activeTab === 'appointments' && (
          <div>
            <h2>Все записи</h2>
            {loading ? <p>Загрузка...</p> : appointments.map(app => (
              <div key={app._id} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div>
                    <p><strong>Клиент:</strong> {app.user?.name || 'Не зарегистрирован'}</p>
                    <p><strong>Телефон:</strong> {app.user?.phone || '—'}</p>
                    <p><strong>Услуга:</strong> {app.service?.name}</p>
                    <p><strong>Мастер:</strong> {app.master?.name}</p>
                    <p><strong>Питомец:</strong> {app.petName}</p>
                    <p><strong>Дата:</strong> {new Date(app.date).toLocaleDateString()} в {app.time}</p>
                  </div>
                  <div>
                    <select value={app.status} onChange={(e) => updateStatus(app._id, e.target.value)} style={{ padding: '8px', borderRadius: '8px' }}>
                      <option value="pending">⏳ Ожидает</option>
                      <option value="confirmed">✅ Подтверждено</option>
                      <option value="completed">🎉 Выполнено</option>
                      <option value="cancelled">❌ Отменено</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Услуги */}
        {activeTab === 'services' && (
          <div>
            <h2>Управление услугами</h2>
            <form onSubmit={addService} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '30px' }}>
              <h3>➕ Добавить услугу</h3>
              <input type="text" placeholder="Название" value={newService.name} onChange={(e) => setNewService({...newService, name: e.target.value})} required style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
              <input type="number" placeholder="Цена" value={newService.price} onChange={(e) => setNewService({...newService, price: e.target.value})} required style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
              <input type="number" placeholder="Длительность (мин)" value={newService.duration} onChange={(e) => setNewService({...newService, duration: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
              <select value={newService.category} onChange={(e) => setNewService({...newService, category: e.target.value})} style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '8px', border: '1px solid #ddd' }}>
                <option value="стрижка">Стрижка</option>
                <option value="гигиена">Гигиена</option>
                <option value="купание">Купание</option>
                <option value="комплекс">Комплекс</option>
              </select>
              <button type="submit" style={{ backgroundColor: '#f5a3b7', padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>➕ Добавить</button>
            </form>
            {services.map(service => (
              <div key={service._id} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '15px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div><h3>{service.name}</h3><p>{service.price} ₽ • {service.duration} мин • {service.category}</p></div>
                <button onClick={() => deleteService(service._id)} style={{ backgroundColor: '#dc2626', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>🗑 Удалить</button>
              </div>
            ))}
          </div>
        )}

        {/* Отзывы */}
        {activeTab === 'reviews' && (
          <div>
            <h2>Управление отзывами</h2>
            {reviews.map(review => (
              <div key={review._id} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div>
                    <p><strong>Автор:</strong> {review.user?.name || 'Неизвестен'}</p>
                    <p><strong>Мастер:</strong> {review.master?.name || 'Не указан'}</p>
                    <p><strong>Оценка:</strong> {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
                    <p><strong>Текст:</strong> {review.text}</p>
                    <p><strong>Статус:</strong> {review.isModerated ? '✅ Опубликован' : '⏳ На модерации'}</p>
                  </div>
                  <div>
                    {!review.isModerated && (
                      <button onClick={() => moderateReview(review._id, true)} style={{ backgroundColor: '#10b981', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', marginRight: '10px', cursor: 'pointer' }}>✅ Одобрить</button>
                    )}
                    <button onClick={() => deleteReview(review._id)} style={{ backgroundColor: '#dc2626', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>🗑 Удалить</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Пользователи */}
        {activeTab === 'users' && (
          <div>
            <h2>Управление пользователями</h2>
            {users.map(userItem => (
              <div key={userItem._id} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div>
                    <p><strong>Имя:</strong> {userItem.name}</p>
                    <p><strong>Email:</strong> {userItem.email}</p>
                    <p><strong>Телефон:</strong> {userItem.phone}</p>
                    <p><strong>Роль:</strong> {userItem.role === 'admin' ? '👑 Админ' : '👤 Пользователь'}</p>
                  </div>
                  <div>
                    <select onChange={(e) => updateUserRole(userItem._id, e.target.value)} defaultValue={userItem.role} style={{ padding: '8px', borderRadius: '8px', marginRight: '10px' }}>
                      <option value="user">Пользователь</option>
                      <option value="admin">Администратор</option>
                    </select>
                    <button onClick={() => deleteUser(userItem._id)} style={{ backgroundColor: '#dc2626', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>🗑 Удалить</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;