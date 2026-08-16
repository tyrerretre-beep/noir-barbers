import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ChevronRight, Clock3, MapPin, Menu, Phone, Scissors, Star, X } from 'lucide-react'
import './styles.css'

const services = [
  ['Мужская стрижка', '60 мин', '2 200 ₽'],
  ['Стрижка + борода', '90 мин', '3 200 ₽'],
  ['Оформление бороды', '45 мин', '1 600 ₽'],
  ['Камуфляж седины', '40 мин', '1 800 ₽'],
  ['Отец + сын', '90 мин', '3 800 ₽'],
  ['Королевское бритьё', '60 мин', '2 000 ₽'],
]

const masters = [
  { name: 'Макс Орлов', role: 'Top barber', exp: '8 лет опыта', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85' },
  { name: 'Даня Ветров', role: 'Senior barber', exp: '6 лет опыта', image: 'https://images.unsplash.com/photo-1622286346003-c14b1dfcf7d0?auto=format&fit=crop&w=900&q=85' },
  { name: 'Илья Рэй', role: 'Barber', exp: '4 года опыта', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85' },
]

const gallery = [
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1592647420148-bfcc177e2117?auto=format&fit=crop&w=1200&q=85'
]

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [bookingOpen, setBookingOpen] = React.useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return <div className="app">
    <header className="nav-wrap">
      <a className="logo" href="#top">NOIR<span>®</span></a>
      <nav className="desktop-nav">
        <button onClick={() => scrollTo('services')}>Услуги</button>
        <button onClick={() => scrollTo('masters')}>Мастера</button>
        <button onClick={() => scrollTo('works')}>Работы</button>
        <button onClick={() => scrollTo('contacts')}>Контакты</button>
      </nav>
      <button className="book ghost" onClick={() => setBookingOpen(true)}>Записаться <ArrowUpRight size={17}/></button>
      <button className="menu-btn" onClick={() => setMenuOpen(true)}><Menu/></button>
    </header>

    {menuOpen && <div className="mobile-menu">
      <button className="close" onClick={() => setMenuOpen(false)}><X/></button>
      {['services','masters','works','contacts'].map((id, i) => <button key={id} onClick={() => scrollTo(id)}>{['Услуги','Мастера','Работы','Контакты'][i]}</button>)}
      <button className="book" onClick={() => {setMenuOpen(false); setBookingOpen(true)}}>Записаться</button>
    </div>}

    <main>
      <section className="hero" id="top">
        <div className="hero-bg"/>
        <div className="hero-overlay"/>
        <div className="hero-content">
          <p className="eyebrow">BARBERSHOP / EST. 2019</p>
          <h1>ХАРАКТЕР<br/>НАЧИНАЕТСЯ<br/><em>С ДЕТАЛЕЙ.</em></h1>
          <p className="hero-copy">Стрижки, борода и уход в пространстве, где стиль не кричит — он говорит за тебя.</p>
          <div className="hero-actions">
            <button className="book light" onClick={() => setBookingOpen(true)}>Записаться <ArrowUpRight size={18}/></button>
            <button className="text-link" onClick={() => scrollTo('services')}>Смотреть услуги <ChevronRight size={17}/></button>
          </div>
        </div>
        <div className="hero-meta">
          <span><MapPin size={16}/> Большая Садовая, 121</span>
          <span><Clock3 size={16}/> Ежедневно 10:00—22:00</span>
        </div>
      </section>

      <section className="intro section">
        <div className="section-number">01</div>
        <div className="intro-main">
          <p className="eyebrow dark">NOIR PHILOSOPHY</p>
          <h2>Не меняем тебя.<br/>Подчеркиваем <em>твоё.</em></h2>
        </div>
        <div className="intro-copy">
          <p>NOIR — барбершоп для тех, кто ценит точность, спокойствие и внимание к деталям. Без конвейера и лишнего пафоса.</p>
          <p>Каждая работа начинается с короткой консультации и заканчивается образом, который легко носить каждый день.</p>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-head">
          <div><p className="eyebrow dark">02 / SERVICES</p><h2>Услуги <em>& цены</em></h2></div>
          <Scissors size={34} strokeWidth={1.3}/>
        </div>
        <div className="service-list">
          {services.map(([name, time, price], i) => <div className="service-row" key={name}>
            <span className="num">0{i+1}</span><h3>{name}</h3><span className="time">{time}</span><strong>{price}</strong><ArrowUpRight size={20}/>
          </div>)}
        </div>
      </section>

      <section className="quote-band">
        <div>NOIR BARBERS</div><span>✦</span><div>YOUR STYLE / YOUR RULES</div><span>✦</span><div>ROSTOV-ON-DON</div>
      </section>

      <section className="masters section" id="masters">
        <div className="section-head">
          <div><p className="eyebrow dark">03 / TEAM</p><h2>Люди, которым<br/><em>доверяют стиль.</em></h2></div>
          <p className="small-copy">Мы не собираем команду случайно. Каждый мастер NOIR проходит внутренний отбор по технике, сервису и чувству формы.</p>
        </div>
        <div className="master-grid">
          {masters.map((m, i) => <article className="master-card" key={m.name}>
            <div className="master-img"><img src={m.image} alt={m.name}/><span>0{i+1}</span></div>
            <div className="master-info"><div><h3>{m.name}</h3><p>{m.role}</p></div><span>{m.exp}</span></div>
          </article>)}
        </div>
      </section>

      <section className="works" id="works">
        <div className="works-head"><p className="eyebrow">04 / SELECTED WORKS</p><h2>Форма. Текстура.<br/><em>Характер.</em></h2></div>
        <div className="gallery">
          {gallery.map((g, i) => <img src={g} alt={`Работа ${i+1}`} key={g}/>)}
        </div>
      </section>

      <section className="reviews section">
        <p className="eyebrow dark">05 / REVIEWS</p>
        <div className="review-card">
          <div className="stars">{Array.from({length:5}).map((_,i)=><Star key={i} size={20} fill="currentColor"/>)}</div>
          <blockquote>«Наконец-то место, где не приходится долго объяснять, чего хочется. Показал пару референсов — Макс сразу понял форму. Уже третий раз прихожу и каждый раз стабильно сильно.»</blockquote>
          <div className="review-author"><strong>Алексей К.</strong><span>постоянный гость NOIR</span></div>
        </div>
      </section>

      <section className="cta" id="contacts">
        <div className="cta-content">
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>Твой следующий<br/><em>образ — здесь.</em></h2>
          <button className="book light big" onClick={() => setBookingOpen(true)}>Выбрать мастера <ArrowUpRight/></button>
        </div>
        <div className="contact-grid">
          <div><span>Адрес</span><strong>Ростов-на-Дону<br/>Большая Садовая, 121</strong></div>
          <div><span>Телефон</span><strong>+7 (900) 123-45-67</strong></div>
          <div><span>Режим работы</span><strong>Ежедневно<br/>10:00—22:00</strong></div>
          <div><span>Соцсети</span><strong className="social">@noir.barbers</strong></div>
        </div>
      </section>
    </main>

    <footer>
      <a className="logo" href="#top">NOIR<span>®</span></a>
      <p>© 2026 NOIR BARBERS. Все права защищены.</p>
      <p>DESIGNED & BUILT BY <strong>OTHYR</strong></p>
    </footer>

    {bookingOpen && <div className="modal-backdrop" onMouseDown={() => setBookingOpen(false)}>
      <div className="modal" onMouseDown={(e)=>e.stopPropagation()}>
        <button className="modal-close" onClick={() => setBookingOpen(false)}><X/></button>
        <p className="eyebrow dark">BOOKING</p>
        <h2>Запись в NOIR</h2>
        <p>Демо-форма для портфолио. Здесь легко подключить YCLIENTS, Telegram или собственную CRM.</p>
        <form onSubmit={(e)=>e.preventDefault()}>
          <input placeholder="Ваше имя" />
          <input placeholder="Телефон" />
          <select defaultValue=""><option value="" disabled>Выберите услугу</option>{services.map(s=><option key={s[0]}>{s[0]}</option>)}</select>
          <button className="book full">Отправить заявку <ArrowUpRight size={18}/></button>
        </form>
      </div>
    </div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
