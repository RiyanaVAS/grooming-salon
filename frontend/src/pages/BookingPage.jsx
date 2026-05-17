import { useState, useEffect } from 'react'
import axios from 'axios'

function BookingPage() {
  const [services, setServices] = useState([])
  const [masters, setMasters] = useState([])
  const [availableTimes, setAvailableTimes] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceId: '',
    masterId: '',
    date: '',
    time: '',
    petName: '',
    notes: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const API_URL = 'http://localhost:5001'
  const user = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    fetchServices()
    fetchMasters()
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        phone: user.phone || ''
      }))
    }
  }, [])

  // Загружаем свободное время при изменении мастера или даты
  useEffect(() => {
    if (formData.masterId && formData.date) {
      fetchAvailableTimes()
    } else {
      setAvailableTimes([])
    }
  }, [formData.masterId, formData.date])

  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/services`)
      setServices(res.data)
      if (res.data.length > 0) {
        setFormData(prev => ({ ...prev, serviceId: res.data[0]._id }))
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка загрузки услуг' })
    }
  }

  const fetchMasters = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/masters`)
      setMasters(res.data)
      if (res.data.length > 0) {
        setFormData(prev => ({ ...prev, masterId: res.data[0]._id }))
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка загрузки мастеров' })
    }
  }

  const fetchAvailableTimes = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/available-times`, {
        params: {
          masterId: formData.masterId,
          date: formData.date
        }
      })
      setAvailableTimes(res.data.available)
      // Если текущее выбранное время недоступно, сбрасываем его
      if (formData.time && !res.data.available.includes(formData.time)) {
        setFormData(prev => ({ ...prev, time: '' }))
      }
    } catch (error) {
      console.error('Ошибка загрузки времени:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const userId = user?.id || null
      const res = await axios.post(`${API_URL}/api/appointments`, { ...formData, userId })
      if (res.data.success) {
        setMessage({ type: 'success', text: '✅ Запись создана! Мы свяжемся с вами.' })
        setFormData({
          name: user?.name || '',
          phone: user?.phone || '',
          serviceId: services[0]?._id || '',
          masterId: masters[0]?._id || '',
          date: '',
          time: '',
          petName: '',
          notes: ''
        })
        setAvailableTimes([])
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || '❌ Ошибка. Попробуйте позже.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: '#f9f6f0', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        
        <h1 style={{ fontSize: '32px', textAlign: 'center', color: '#222', marginBottom: '8px' }}>Запись на груминг</h1>
        <p style={{ textAlign: 'center', color: '#777', marginBottom: '30px' }}>Заполните форму</p>

        {message && (
          <div style={{
            backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
            color: message.type === 'success' ? '#155724' : '#721c24',
            padding: '12px',
            borderRadius: '12px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ 
          background: 'white', 
          borderRadius: '20px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.05)'
        }}>
          
          <input type="text" name="name" placeholder="Ваше имя" value={formData.name} onChange={handleChange} required disabled={!!user} style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px', background: user ? '#f0f0f0' : 'white' }} />
          <input type="tel" name="phone" placeholder="Телефон" value={formData.phone} onChange={handleChange} required disabled={!!user} style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px', background: user ? '#f0f0f0' : 'white' }} />
          <input type="text" name="petName" placeholder="Кличка питомца" value={formData.petName} onChange={handleChange} required style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px' }} />
          
          <select name="serviceId" value={formData.serviceId} onChange={handleChange} required style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px', background: 'white' }}>
            {services.map(s => (<option key={s._id} value={s._id}>{s.name} — {s.price} ₽</option>))}
          </select>

          <select name="masterId" value={formData.masterId} onChange={handleChange} required style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px', background: 'white' }}>
            {masters.map(m => (<option key={m._id} value={m._id}>{m.name}</option>))}
          </select>

          <input type="date" name="date" value={formData.date} onChange={handleChange} required style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px' }} />

          <select name="time" value={formData.time} onChange={handleChange} required style={{ width: '100%', padding: '14px', marginBottom: '14px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '15px', background: 'white' }}>
            <option value="">Выберите время</option>
            {availableTimes.map(t => (<option key={t} value={t}>{t}</option>))}
          </select>

          <textarea name="notes" placeholder="Пожелания" value={formData.notes} onChange={handleChange} rows="3" style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '12px', border: '1px solid #ddd', fontSize: '14px', fontFamily: 'inherit', resize: 'vertical' }} />

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#e85d75', color: 'white', border: 'none', borderRadius: '40px', fontSize: '16px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Отправка...' : 'Записаться'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingPage