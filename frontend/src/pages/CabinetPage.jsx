import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function CabinetPage() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user'))
  const API_URL = 'http://localhost:5001'

  useEffect(() => {
    if (user) {
      fetchAppointments()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/appointments/user/${user.id}`)
      setAppointments(res.data)
    } catch (error) {
      console.error('Ошибка загрузки записей:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div style={{ background: '#faf6f0', minHeight: '100vh', padding: '60px 20px', textAlign: 'center' }}>
        <h2>Пожалуйста, войдите в аккаунт</h2>
        <p>Для просмотра личного кабинета необходимо авторизоваться</p>
        <Link to="/" style={{ backgroundColor: '#f5a3b7', color: '#1a1a2e', padding: '10px 20px', borderRadius: '30px', textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>На главную</Link>
      </div>
    )
  }

  return (
    <div style={{ background: '#faf6f0', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', color: '#1a1a2e', marginBottom: '10px' }}>👤 Личный кабинет</h1>
        <p style={{ color: '#666', marginBottom: '40px' }}>Ваши записи на груминг</p>

        {loading ? (
          <p>Загрузка...</p>
        ) : appointments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', backgroundColor: 'white', borderRadius: '20px' }}>
            <p>У вас пока нет записей</p>
            <Link to="/booking" style={{ backgroundColor: '#f5a3b7', color: '#1a1a2e', padding: '10px 20px', borderRadius: '30px', textDecoration: 'none', display: 'inline-block', marginTop: '20px' }}>Записаться</Link>
          </div>
        ) : (
          appointments.map((app, idx) => (
            <div key={idx} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '15px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ color: '#1a1a2e' }}>{app.service?.name}</h3>
                  <p>Мастер: {app.master?.name}</p>
                  <p>Питомец: {app.petName}</p>
                  <p>Дата: {new Date(app.date).toLocaleDateString()} в {app.time}</p>
                </div>
                <div>
                  <span style={{
                    backgroundColor: app.status === 'pending' ? '#fef3c7' : '#d4edda',
                    color: app.status === 'pending' ? '#92400e' : '#155724',
                    padding: '5px 15px',
                    borderRadius: '20px',
                    fontSize: '14px'
                  }}>
                    {app.status === 'pending' ? 'Ожидает подтверждения' : 'Подтверждено'}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CabinetPage