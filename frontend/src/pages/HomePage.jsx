function HomePage() {
  const services = [
    { icon: 'fas fa-cut', title: 'Стрижка', price: 'от 2000 ₽', desc: 'Модельная и гигиеническая стрижка', color: '#fdf2f8' },
    { icon: 'fas fa-hand-sparkles', title: 'Купание', price: 'от 1000 ₽', desc: 'Профессиональная косметика', color: '#f0fdf4' },
    { icon: 'fas fa-paw', title: 'Маникюр', price: 'от 500 ₽', desc: 'Уход за когтями', color: '#fefce8' },
    { icon: 'fas fa-crown', title: 'VIP-комплекс', price: 'от 4000 ₽', desc: 'Всё включено', color: '#fef3c7' }
  ];

  const advantages = [
    { icon: 'fas fa-trophy', title: 'Опыт 5+ лет', desc: 'Профессиональные мастера' },
    { icon: 'fas fa-shield-alt', title: 'Безопасно', desc: 'Гипоаллергенная косметика' },
    { icon: 'fas fa-heart', title: 'Любовь к животным', desc: 'Индивидуальный подход' },
    { icon: 'fas fa-clock', title: 'Удобный график', desc: 'Ежедневно 9:00–21:00' }
  ];

  return (
    <div style={{ backgroundColor: '#faf6f0' }}>
      {/* Герой-секция с фоном */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        padding: '100px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>
          <i className="fas fa-dog"></i>
        </div>
        <h1 style={{ fontSize: '52px', marginBottom: '20px' }}>Профессиональный груминг</h1>
        <p style={{ fontSize: '22px', marginBottom: '35px', opacity: 0.9 }}>Забота о красоте и здоровье вашего питомца</p>
        <a href="/booking" style={{
          background: '#f5a3b7',
          color: '#1a1a2e',
          padding: '16px 48px',
          borderRadius: '50px',
          textDecoration: 'none',
          fontSize: '18px',
          fontWeight: 'bold',
          display: 'inline-block',
          transition: 'transform 0.3s'
        }}>📅 Записаться онлайн</a>
      </div>

      {/* Услуги */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '36px', color: '#1a1a2e', marginBottom: '15px' }}>Наши услуги</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '50px' }}>Выберите идеальный уход для вашего питомца</p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px'
        }}>
          {services.map((s, i) => (
            <div key={i} style={{
              background: s.color,
              borderRadius: '24px',
              padding: '40px 30px',
              textAlign: 'center',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }}>
              <i className={s.icon} style={{ fontSize: '50px', color: '#1a1a2e', marginBottom: '20px' }}></i>
              <h3 style={{ fontSize: '24px', color: '#1a1a2e', marginBottom: '10px' }}>{s.title}</h3>
              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#f5a3b7', marginBottom: '10px' }}>{s.price}</p>
              <p style={{ color: '#666' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Преимущества */}
      <div style={{ background: 'white', padding: '80px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', color: '#1a1a2e', marginBottom: '15px' }}>Почему выбирают нас?</h2>
          <p style={{ color: '#666', marginBottom: '50px' }}>Мы любим животных и заботимся о каждом питомце</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px'
          }}>
            {advantages.map((a, i) => (
              <div key={i}>
                <i className={a.icon} style={{ fontSize: '45px', color: '#f5a3b7', marginBottom: '15px' }}></i>
                <h3 style={{ fontSize: '20px', color: '#1a1a2e', marginBottom: '8px' }}>{a.title}</h3>
                <p style={{ color: '#777' }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;