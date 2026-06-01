import { PIZZERIAS } from '../data/mockData';
import { Header } from '../components/Header';
import { Link } from 'react-router-dom';
import { Star, Clock, Bike } from 'lucide-react';

export function Home() {
  return (
    <div className="page-container">
      <Header />
      
      <main className="content">
        <section className="missions-section">
          <h3>Missões Ativas</h3>
          <div className="mission-card">
            <div className="mission-info">
              <h4>Peça 1 Pizza Vegana</h4>
              <p>Recompensa: Frete Grátis no próximo pedido</p>
            </div>
            <div className="progress-bar">
              <div className="progress" style={{ width: '0%' }}></div>
            </div>
            <span className="progress-text">0/1</span>
          </div>
        </section>

        <section className="categories-scroll">
          <button className="cat-pill active">Todas</button>
          <button className="cat-pill">Sem Glúten</button>
          <button className="cat-pill">Fitness</button>
          <button className="cat-pill">Premium</button>
        </section>

        <section className="feed-section">
          <h3>Pizzarias Parceiras</h3>
          <div className="feed-list">
            {PIZZERIAS.map(p => (
              <Link to={`/pizzeria/${p.id}`} key={p.id} className="pizzeria-card">
                <div className="pizzeria-img" style={{ backgroundImage: `url(${p.image})` }}></div>
                <div className="pizzeria-details">
                  <div className="pizzeria-header">
                    <h4>{p.name}</h4>
                    <span className="rating"><Star size={14} fill="#fbbf24" color="#fbbf24"/> {p.rating}</span>
                  </div>
                  <div className="pizzeria-meta">
                    <span><Clock size={14} /> {p.deliveryTime}</span>
                    <span><Bike size={14} /> {p.deliveryFee === 0 ? 'Grátis' : `R$ ${p.deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="pizzeria-tags">
                    {p.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
