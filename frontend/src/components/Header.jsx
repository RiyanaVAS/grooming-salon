import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import AuthModal from './AuthModal'

function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        console.error('Ошибка парсинга user:', e)
        localStorage.removeItem('user')
      }
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <>
      <div style={{
        backgroundColor: '#1a1a2e',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        borderBottom: '3px solid #f5a3b7'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '36px' }}>🐩</span>
          <div>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#f5a3b7' }}>Пудель & Ко</span>
            <p style={{ color: '#aaa', fontSize: '12px', margin: 0 }}>Груминг-салон</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '35px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Главная</Link>
          <Link to="/services" style={{ color: '#fff', textDecoration: 'none' }}>Услуги</Link>
          <Link to="/gallery" style={{ color: '#fff', textDecoration: 'none' }}>Галерея</Link>
          <Link to="/booking" style={{ color: '#fff', textDecoration: 'none' }}>Запись</Link>
          <Link to="/reviews" style={{ color: '#fff', textDecoration: 'none' }}>Отзывы</Link>
          
          {user ? (
            <>
              <Link to="/cabinet" style={{ color: '#f5a3b7', textDecoration: 'none' }}>👤 {user.name}</Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ color: '#f5a3b7', textDecoration: 'none' }}>🔐 Админ</Link>
              )}
              <button onClick={handleLogout} style={{ background: 'none', border: '1px solid #f5a3b7', color: '#f5a3b7', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer' }}>Выйти</button>
            </>
          ) : (
            <button onClick={() => setIsAuthOpen(true)} style={{ backgroundColor: '#f5a3b7', color: '#1a1a2e', padding: '8px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>Войти</button>
          )}
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLogin={handleLogin} 
      />
    </>
  )
}

export default Header