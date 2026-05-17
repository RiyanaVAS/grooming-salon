function ServicesPage() {
  const services = [
    { name: 'Стрижка модельная', price: '2500 ₽', time: '90 мин', popular: true },
    { name: 'Стрижка гигиеническая', price: '1500 ₽', time: '45 мин', popular: false },
    { name: 'Купание с шампунем', price: '1000 ₽', time: '30 мин', popular: false },
    { name: 'Чистка ушей + когти', price: '700 ₽', time: '20 мин', popular: false },
    { name: 'Вычёсывание', price: '800 ₽', time: '30 мин', popular: false },
    { name: 'SPA-уход', price: '2000 ₽', time: '60 мин', popular: true }
  ]

  return (
    <div style={{ background: '#faf6f0', minHeight: '100vh', padding: '60px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ fontSize: '50px' }}>✂️</span>
          <h1 style={{ fontSize: '42px', color: '#1a1a2e', marginTop: '10px' }}>Услуги и цены</h1>
          <p style={{ color: '#666', fontSize: '18px' }}>Прозрачные цены, никаких скрытых платежей</p>
        </div>
        
        {services.map((service, index) => (
          <div key={index} style={{
            background: 'white',
            borderRadius: '16px',
            padding: '22px 28px',
            marginBottom: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)'
          }}>
            <div>
              <h3 style={{ fontSize: '20px', color: '#1a1a2e' }}>
                {service.name}
                {service.popular && (
                  <span style={{ 
                    background: '#f5a3b7', 
                    fontSize: '11px', 
                    padding: '3px 12px', 
                    borderRadius: '20px',
                    marginLeft: '12px',
                    color: '#1a1a2e',
                    fontWeight: 'normal'
                  }}>★ Популярный</span>
                )}
              </h3>
              <span style={{ color: '#999', fontSize: '14px' }}>⏱ {service.time}</span>
            </div>
            <div>
              <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#f5a3b7' }}>{service.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServicesPage