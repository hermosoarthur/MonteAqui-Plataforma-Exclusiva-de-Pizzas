import { useState } from 'react';
import { ArrowLeft, ChefHat, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Componente isolado para o B2B da Pizzaria
export function AdminDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([
    { id: '#1283', customer: 'João Silva', type: 'Custom', name: 'Explosão de Bacon', total: 'R$ 68,50', status: 'preparando', toppings: ['Molho Extra', 'Bacon Duplo', 'Cheddar'] },
    { id: '#1284', customer: 'Maria A.', type: 'Menu', name: 'Calabresa Classic', total: 'R$ 45,00', status: 'novo', toppings: ['Calabresa', 'Cebola'] },
    { id: '#1285', customer: 'Pedro H.', type: 'Custom', name: 'Veggie Monstra', total: 'R$ 72,00', status: 'novo', toppings: ['Rúcula', 'Tomate Seco', 'Gorgonzola', 'Palmito'] }
  ]);

  const [ingredients, setIngredients] = useState([
    { name: 'Bacon Cubos', inStock: true },
    { name: 'Cheddar Premium', inStock: true },
    { name: 'Rúcula Fresca', inStock: false },
    { name: 'Mussarela', inStock: true }
  ]);

  const toggleStock = (idx: number) => {
    const updated = [...ingredients];
    updated[idx].inStock = !updated[idx].inStock;
    setIngredients(updated);
  };

  return (
    <div className="page-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn-icon" onClick={() => navigate('/')}><ArrowLeft /></button>
          <div>
            <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}><ChefHat color="var(--primary)" /> Cockpit da Pizzaria</h1>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Visão do Proprietário (Admin B2B)</p>
          </div>
        </div>
      </header>

      {/* Resumo Financeiro */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Faturamento Fim de Semana</span>
            <TrendingUp color="#22c55e" size={20} />
          </div>
          <h2 style={{ fontSize: '2.5rem', margin: 0 }}>R$ 4.250,00</h2>
          <span style={{ color: '#22c55e', fontSize: '0.9rem' }}>+12% vs semana passada</span>
        </div>
        
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Ticket Médio (Pizzas Menú vs Customizadas)</span>
            <ChefHat color="var(--primary)" size={20} />
          </div>
          <h2 style={{ fontSize: '2.5rem', margin: 0 }}>R$ 75,40</h2>
          <span style={{ color: '#22c55e', fontSize: '0.9rem' }}>Customizadas convertem 35% a mais</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Fila de Pedidos */}
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Fila: Entrando Agora 🔥</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {orders.map((order) => (
              <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: order.status === 'novo' ? 'rgba(234, 179, 8, 0.1)' : 'transparent' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <strong>{order.id}</strong> - {order.customer}
                    <span style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', backgroundColor: order.type === 'Custom' ? 'var(--primary)' : '#4b5563', color: 'white' }}>
                      {order.type}
                    </span>
                  </div>
                  {order.type === 'Custom' && <div style={{ fontStyle: 'italic', marginBottom: '0.5rem' }}>"{order.name}"</div>}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                    {order.toppings.map((t, idx) => (
                      <span key={idx} style={{ backgroundColor: 'var(--bg-color)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <strong>{order.total}</strong>
                  {order.status === 'novo' ? (
                     <button style={{ backgroundColor: '#22c55e', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer' }}>Aceitar Pedido</button>
                  ) : (
                    <span style={{ color: '#eab308' }}>Em preparo...</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gestão Rápida de Estoque */}
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Gestão Rápida (Estoque)</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Desative ingredientes que acabaram na cozinha.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
            {ingredients.map((ing, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                <span style={{ color: ing.inStock ? 'var(--text)' : 'var(--text-muted)', textDecoration: ing.inStock ? 'none' : 'line-through' }}>{ing.name}</span>
                <button 
                  onClick={() => toggleStock(idx)}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  {ing.inStock ? <CheckCircle color="#22c55e" /> : <XCircle color="#ef4444" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
