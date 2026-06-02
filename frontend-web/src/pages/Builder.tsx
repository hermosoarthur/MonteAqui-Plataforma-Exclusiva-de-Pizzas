import { useState, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { INGREDIENTS_DB, PIZZERIAS } from '../data/mockData';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { StylizedPizza } from '../components/3d/StylizedPizza';

const STEPS = [
  { id: 'dough', title: 'Massa' },
  { id: 'sauce', title: 'Molho Base' },
  { id: 'toppings', title: 'Ingredientes' },
  { id: 'border', title: 'Borda' }
];

export function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pizzeria = PIZZERIAS.find(p => p.id === id);

  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, any>>({
    dough: INGREDIENTS_DB.dough[0],
    sauce: null,
    toppings: [],
    border: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successToken, setSuccessToken] = useState<string | null>(null);
  const [pizzaName, setPizzaName] = useState("");

  const [buildMode, setBuildMode] = useState<'whole' | 'half'>('whole');
  const [activeHalf, setActiveHalf] = useState<1 | 2>(1);

  const handleSelectSingle = (category: string, item: any) => {
    setSelections(prev => ({ ...prev, [category]: item }));
  };

  const handleToggleMultiple = (category: string, item: any) => {
    setSelections(prev => {
      const currentList = prev[category] as any[];
      // Quando meio a meio, o lado selecionado importa
      const targetHalf = buildMode === 'half' ? activeHalf : 0;
      
      const existsIdx = currentList.findIndex(i => i.id === item.id && i.half === targetHalf);
      if (existsIdx !== -1) {
        // Remover
        const newList = [...currentList];
        newList.splice(existsIdx, 1);
        return { ...prev, [category]: newList };
      }
      if (currentList.length >= 30) {
        alert("Limite máximo de 30 ingredientes alcançado!");
        return prev;
      }
      return { ...prev, [category]: [...currentList, { ...item, quantity: 1, half: targetHalf }] };
    });
  };

  const calculateTotal = () => {
    let total = 20.0;
    if (selections.dough) total += selections.dough.price;
    if (selections.sauce) total += selections.sauce.price;
    if (selections.border) total += selections.border.price;
    
    selections.toppings.forEach((t: any) => {
      // Se tiver atributo `half` e for preenchido em 1 lado só (t.half > 0), cobra metade do preço
      const priceMultiplier = t.half > 0 ? 0.5 : 1;
      total += t.price * t.quantity * priceMultiplier;
    });
    
    return total;
  };

  const handleCheckout = async () => {
    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/orders/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [
            {
              type: "custom_pizza",
              base_price: 20.0,
              ingredients: [
                selections.dough,
                selections.sauce,
                ...selections.toppings,
                selections.border
              ].filter(Boolean)
            }
          ]
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao processar o pedido');
      setSuccessToken(data.order.delivery_token);
    } catch (err: any) {
      alert(`Aviso: ${err.message}. Usando modo de demonstração.`);
      // Fallback mock token so the demo works even without backend
      setSuccessToken('DEMO7X');
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentCategory = STEPS[currentStep].id as keyof typeof INGREDIENTS_DB;
  const items = INGREDIENTS_DB[currentCategory];

  return (
    <div className="page-container builder-page" style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <header className="builder-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ArrowLeft size={24} /></button>
        <h2>Montando em {pizzeria?.name}</h2>
      </header>

      {/* 3D/2D Preview */}
      <div className="pizza-3d-wrapper">
        <Suspense fallback={<div className="loading-3d">Carregando animação...</div>}>
          <StylizedPizza />
        </Suspense>
      </div>

      {/* Stepper */}
      <div className="stepper">
        {STEPS.map((step, idx) => (
          <div key={step.id} className={`step ${idx === currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
               onClick={() => setCurrentStep(idx)} style={{ cursor: 'pointer' }}>
            <div className="step-number">{idx < currentStep ? <CheckCircle2 size={16} /> : idx + 1}</div>
            <span>{step.title}</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <main className="content builder-content">
        <h3>
          {STEPS[currentStep].title}
          {currentCategory === 'toppings' && (
            <span className="limit-warning"> — {selections.toppings.length}/30 itens</span>
          )}
        </h3>

        {currentCategory === 'toppings' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', backgroundColor: 'var(--card-bg)', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)', marginBottom: '1rem' }}>
              <button 
                onClick={() => setBuildMode('whole')}
                style={{ flex: 1, padding: '0.8rem', border: 'none', backgroundColor: buildMode === 'whole' ? 'var(--primary)' : 'transparent', color: buildMode === 'whole' ? '#fff' : 'var(--text)', cursor: 'pointer', fontWeight: 'bold' }}>
                Pizza Inteira
              </button>
              <button 
                onClick={() => setBuildMode('half')}
                style={{ flex: 1, padding: '0.8rem', border: 'none', backgroundColor: buildMode === 'half' ? 'var(--primary)' : 'transparent', color: buildMode === 'half' ? '#fff' : 'var(--text)', cursor: 'pointer', fontWeight: 'bold' }}>
                Meio a Meio
              </button>
            </div>
            
            {buildMode === 'half' && (
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                <button
                  onClick={() => setActiveHalf(1)}
                  style={{ padding: '0.4rem 1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', backgroundColor: activeHalf === 1 ? 'var(--bg-color)' : 'transparent', color: activeHalf === 1 ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Lado 1 (Esq)
                </button>
                <button
                  onClick={() => setActiveHalf(2)}
                  style={{ padding: '0.4rem 1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', backgroundColor: activeHalf === 2 ? 'var(--bg-color)' : 'transparent', color: activeHalf === 2 ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Lado 2 (Dir)
                </button>
              </div>
            )}
          </div>
        )}

        <div className="builder-grid">
          {(items as any[]).map((item: any) => {
            const currentHalf = buildMode === 'half' ? activeHalf : 0;
            const isSelected = currentCategory === 'toppings'
              ? selections.toppings.some((t: any) => t.id === item.id && t.half === currentHalf)
              : selections[currentCategory]?.id === item.id;

            return (
              <div
                key={item.id}
                className={`builder-item-card ${isSelected ? 'selected' : ''}`}
                onClick={() => currentCategory === 'toppings' ? handleToggleMultiple(currentCategory, item) : handleSelectSingle(currentCategory, item)}
              >
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <span>{item.price === 0 ? 'Grátis' : `+ R$ ${item.price.toFixed(2)}`}</span>
                </div>
                {isSelected && <div className="selected-indicator"><CheckCircle2 size={20} /></div>}
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <div className="builder-footer">
        {currentStep === STEPS.length - 1 && (
          <div className="pizza-name-input" style={{ marginBottom: '1rem', width: '100%' }}>
            <input 
              type="text" 
              placeholder="Dê um nome para a sua criação! (Ex: A Suprema do Arthur)"
              value={pizzaName}
              onChange={(e) => setPizzaName(e.target.value)}
              style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text)' }}
            />
          </div>
        )}
        <div className="price-preview">
          <span>Subtotal</span>
          <strong>R$ {calculateTotal().toFixed(2)}</strong>
        </div>
        <div className="nav-buttons">
          {currentStep > 0 && (
            <button className="btn-secondary" onClick={() => setCurrentStep(prev => prev - 1)}>Voltar</button>
          )}
          {currentStep < STEPS.length - 1 ? (
            <button className="btn-primary" onClick={() => setCurrentStep(prev => prev + 1)}>Próximo</button>
          ) : (
            <button className="btn-primary" onClick={handleCheckout} disabled={isSubmitting}>
              {isSubmitting ? 'Finalizando...' : 'Finalizar Pedido'}
            </button>
          )}
        </div>
      </div>

      {/* Success Modal */}
      {successToken && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ color: 'var(--primary)', border: 'none', marginBottom: '0.5rem' }}>Pizza a caminho! 🍕</h2>
            {pizzaName && <h3 style={{ margin: '0.5rem 0 1rem', fontStyle: 'italic' }}>"{pizzaName}"</h3>}
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Mostre este código ao entregador:</p>
            <div className="token-display">{successToken}</div>
            <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Total: R$ {calculateTotal().toFixed(2)}</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <button 
                className="btn-success" 
                style={{ backgroundColor: '#25D366', color: 'white', fontWeight: 'bold' }}
                onClick={() => {
                  const encodedMessage = encodeURIComponent(`Acabei de inventar uma pizza insana no MonteAqui: ${pizzaName ? '"' + pizzaName + '"' : 'Minha Pizza Customizada'} 🍕! Baixe o app e crie a sua exclusiva usando meu convite!`);
                  window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
                }}
              >
                Compartilhar no WhatsApp
              </button>
              <button className="btn-primary" onClick={() => navigate('/')}>Voltar para o Início</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
