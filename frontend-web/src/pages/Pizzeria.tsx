import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PIZZERIAS } from '../data/mockData';
import { ArrowLeft, Star, Plus, Heart, Search, ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Pizzeria() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pizzeria = PIZZERIAS.find(p => p.id === id);

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedCreation, setSelectedCreation] = useState<any>(null);

  if (!pizzeria) return <div>Pizzaria não encontrada</div>;

  const handleNext = () => {
    if (pizzeria.socialCreations) {
      setCarouselIndex((prev) => (prev + 1) % pizzeria.socialCreations!.length);
    }
  };

  const handlePrev = () => {
    if (pizzeria.socialCreations) {
      setCarouselIndex((prev) => (prev - 1 + pizzeria.socialCreations!.length) % pizzeria.socialCreations!.length);
    }
  };

  const currentCreation = pizzeria.socialCreations && pizzeria.socialCreations[carouselIndex];

  return (
    <div className="page-container">
      <div className="pizzeria-banner" style={{ backgroundImage: `url(${pizzeria.image})` }}>
        <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={24}/></button>
      </div>
      
      <main className="content pizzeria-content">
        <div className="pizzeria-header-info">
          <h2>{pizzeria.name}</h2>
          <span className="rating-badge"><Star size={16} fill="#fbbf24" color="#fbbf24"/> {pizzeria.rating}</span>
        </div>

        {/* Action Call for Builder */}
        <div className="builder-cta">
          <h3>Sua pizza, suas regras.</h3>
          <p>Mais de 1000 combinações possíveis.</p>
          <Link to={`/builder/${pizzeria.id}`} className="cta-btn">
            <Plus size={20} />
            Montar Pizza Personalizada
          </Link>
        </div>

        {/* Social Feed - Criações da Galera (Gamificação) */}
        {pizzeria.socialCreations && pizzeria.socialCreations.length > 0 && currentCreation && (
          <section className="feed-section" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🔥 Inspirações da Galera <span style={{ fontSize: '0.8rem', backgroundColor: 'var(--primary)', color: 'white', padding: '2px 6px', borderRadius: '8px' }}>Top</span></h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Seta para os lados para ver mais criações e imite o pedido.</p>
            
            <div className="social-carousel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button onClick={handlePrev} style={{ background: 'var(--panel-bg)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChevronLeft size={20} />
              </button>
              
              <div style={{ flex: 1, background: 'var(--panel-bg)', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                  <img src={currentCreation.avatar} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} alt={currentCreation.user} />
                  <div style={{ textAlign: 'left' }}>
                    <strong style={{ fontSize: '1rem' }}>{currentCreation.user}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Montou há pouco</div>
                  </div>
                </div>
                <h4 style={{ fontStyle: 'italic', marginBottom: '1.2rem', color: 'var(--accent)', fontSize: '1.2rem' }}>"{currentCreation.pizzaName}"</h4>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'var(--text-muted)' }}><Heart size={16} color="#ef4444" fill="#ef4444" /> {currentCreation.likes}</span>
                  <button onClick={() => setSelectedCreation(currentCreation)} style={{ background: 'var(--primary)', border: 'none', padding: '8px 16px', borderRadius: '20px', color: 'white', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 'bold' }}>🌶️ Imitar</button>
                </div>
              </div>

              <button onClick={handleNext} style={{ background: 'var(--panel-bg)', border: 'none', color: 'white', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChevronRight size={20} />
              </button>
            </div>
          </section>
        )}

        {/* Real Photos of the Place / Food */}
        {pizzeria.realPhotos && pizzeria.realPhotos.length > 0 && (
          <section className="photos-section" style={{ marginBottom: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Search size={18} /> O Ambiente e a Massa Real</h3>
            <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', marginTop: '1rem', paddingBottom: '0.5rem' }}>
              {pizzeria.realPhotos.map((photo: string, idx: number) => (
                <img key={idx} src={photo} alt={`Real shot ${idx}`} style={{ width: '200px', height: '140px', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
              ))}
            </div>
          </section>
        )}

        {/* Reviews Section */}
        {pizzeria.reviews && (
          <section className="reviews-section" style={{ marginBottom: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Avaliações do Restaurante</h3>
            {pizzeria.reviews.map((rev: any, idx: number) => (
              <div key={idx} style={{ marginBottom: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <strong style={{ fontSize: '0.9rem' }}>{rev.user}</strong>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#fbbf24', fontSize: '0.85rem' }}><Star size={12} fill="#fbbf24" /> {rev.rating}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>"{rev.text}"</p>
              </div>
            ))}
          </section>
        )}

        {/* Pre-made Combos (Dietary Restrictions) */}
        <section className="combos-section">
          <h3>Combos & Sugestões</h3>
          <div className="combos-list">
            {pizzeria.combos.map(combo => (
              <div key={combo.id} className="combo-card">
                <div className="combo-info">
                  <h4>{combo.name}</h4>
                  <p>{combo.description}</p>
                  <span className="price">R$ {combo.price.toFixed(2)}</span>
                </div>
                <button className="add-combo-btn">Adicionar</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
