import { useParams, Link, useNavigate } from 'react-router-dom';
import { PIZZERIAS } from '../data/mockData';
import { ArrowLeft, Star, Plus } from 'lucide-react';

export function Pizzeria() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pizzeria = PIZZERIAS.find(p => p.id === id);

  if (!pizzeria) return <div>Pizzaria não encontrada</div>;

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
