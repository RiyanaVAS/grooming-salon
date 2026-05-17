import { useState, useEffect } from 'react';
import axios from 'axios';

function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ rating: 5, text: '', masterId: '' });
  const [masters, setMasters] = useState([]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const API_URL = 'http://localhost:5001';

  useEffect(() => {
    fetchReviews();
    fetchMasters();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/reviews`);
      setReviews(res.data);
    } catch (error) {
      console.error('Ошибка загрузки отзывов:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMasters = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/masters`);
      setMasters(res.data);
    } catch (error) {
      console.error('Ошибка загрузки мастеров:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setMessage({ type: 'error', text: 'Пожалуйста, войдите в аккаунт, чтобы оставить отзыв' });
      return;
    }
    
    setSubmitting(true);
    setMessage('');
    
    try {
      await axios.post(`${API_URL}/api/reviews`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage({ type: 'success', text: '✅ Спасибо за отзыв! Он появится после проверки.' });
      setFormData({ rating: 5, text: '', masterId: '' });
      fetchReviews();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Ошибка при отправке' });
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div style={{ backgroundColor: '#faf6f0', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '42px', textAlign: 'center', color: '#1a1a2e', marginBottom: '15px' }}>
          💬 Отзывы клиентов
        </h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '50px' }}>
          Что говорят о нас наши клиенты
        </p>

        {/* Форма добавления отзыва */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '24px',
          padding: '30px',
          marginBottom: '40px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
        }}>
          <h2 style={{ fontSize: '24px', color: '#1a1a2e', marginBottom: '20px' }}>📝 Оставить отзыв</h2>
          
          {message && (
            <div style={{
              backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
              color: message.type === 'success' ? '#155724' : '#721c24',
              padding: '12px',
              borderRadius: '12px',
              marginBottom: '20px'
            }}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#1a1a2e', fontWeight: 'bold' }}>Оценка</label>
              <select name="rating" value={formData.rating} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ddd' }}>
                <option value="5">★★★★★ (отлично)</option>
                <option value="4">★★★★☆ (хорошо)</option>
                <option value="3">★★★☆☆ (средне)</option>
                <option value="2">★★☆☆☆ (плохо)</option>
                <option value="1">★☆☆☆☆ (ужасно)</option>
              </select>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#1a1a2e', fontWeight: 'bold' }}>Мастер (необязательно)</label>
              <select name="masterId" value={formData.masterId} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ddd' }}>
                <option value="">Не выбрано</option>
                {masters.map(m => (
                  <option key={m._id} value={m._id}>{m.name}</option>
                ))}
              </select>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#1a1a2e', fontWeight: 'bold' }}>Ваш отзыв</label>
              <textarea
                name="text"
                value={formData.text}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Расскажите о вашем опыте..."
                style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #ddd', resize: 'vertical' }}
              />
            </div>
            
            <button
              type="submit"
              disabled={submitting}
              style={{
                backgroundColor: '#f5a3b7',
                color: '#1a1a2e',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '40px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              {submitting ? 'Отправка...' : '📨 Отправить отзыв'}
            </button>
          </form>
        </div>

        {/* Список отзывов */}
        <div>
          {loading ? (
            <p style={{ textAlign: 'center' }}>Загрузка...</p>
          ) : reviews.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666' }}>Пока нет отзывов. Будьте первым!</p>
          ) : (
            reviews.map((review) => (
              <div key={review._id} style={{
                backgroundColor: 'white',
                borderRadius: '20px',
                padding: '25px',
                marginBottom: '20px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '15px' }}>
                  <div>
                    <h3 style={{ color: '#1a1a2e', margin: 0 }}>{review.user?.name || 'Аноним'}</h3>
                    {review.master && (
                      <p style={{ color: '#888', fontSize: '14px', margin: '5px 0 0' }}>Мастер: {review.master.name}</p>
                    )}
                  </div>
                  <div style={{ fontSize: '20px', color: '#f5a3b7' }}>
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p style={{ color: '#555', lineHeight: '1.6', marginTop: '10px' }}>{review.text}</p>
                <p style={{ color: '#999', fontSize: '12px', marginTop: '15px' }}>
                  {new Date(review.createdAt).toLocaleDateString('ru-RU')}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ReviewsPage;