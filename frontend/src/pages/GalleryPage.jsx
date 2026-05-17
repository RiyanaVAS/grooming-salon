import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function GalleryPage() {
  const works = [
    { id: 1, title: 'Стрижка собаки', category: 'Стрижка', image: '/images/dog1.jpg' },
    { id: 2, title: 'Стрижка кошки', category: 'Стрижка', image: '/images/cat-after.jpg' },
    { id: 3, title: 'Мытьё', category: 'Уход', image: '/images/clear.jpg' },
  ];

  return (
    <div style={{ backgroundColor: '#faf6f0', minHeight: '100vh' }}>
      
      {/* Hero секция */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '48px', marginBottom: '15px' }}>Наши работы</h1>
        <p style={{ fontSize: '20px', opacity: 0.9 }}>Груминг собак и кошек</p>
      </div>

      {/* Слайдер */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>
        <h2 style={{ fontSize: '32px', textAlign: 'center', color: '#1a1a2e', marginBottom: '40px' }}>
          ✨ Наши работы
        </h2>
        
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          style={{ paddingBottom: '40px' }}
        >
          {works.map((work) => (
            <SwiperSlide key={work.id}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}>
                <img 
                  src={work.image} 
                  alt={work.title}
                  style={{
                    width: '100%',
                    height: '280px',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '18px', color: '#1a1a2e' }}>{work.title}</h3>
                  <span style={{
                    backgroundColor: '#f5a3b7',
                    padding: '4px 14px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    display: 'inline-block',
                    marginTop: '8px',
                    color: '#1a1a2e'
                  }}>{work.category}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Призыв */}
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2 style={{ fontSize: '28px', color: '#1a1a2e', marginBottom: '15px' }}>Хотите такой же результат?</h2>
        <p style={{ color: '#666', marginBottom: '25px' }}>Запишите своего питомца уже сегодня</p>
        <a href="/booking" style={{
          backgroundColor: '#f5a3b7',
          color: '#1a1a2e',
          padding: '14px 42px',
          borderRadius: '50px',
          textDecoration: 'none',
          fontWeight: 'bold',
          display: 'inline-block'
        }}>📅 Записаться сейчас</a>
      </div>
    </div>
  );
}

export default GalleryPage;