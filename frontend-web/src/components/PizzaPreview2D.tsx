import { useState, useEffect } from 'react';

export function PizzaPreview2D() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Loop de animação um pouco mais longo e suave
    const timer = setInterval(() => {
      setStep((prev) => (prev >= 6 ? 0 : prev + 1));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Estilo base limpo e moderno para elementos circulares
  const layerBase: React.CSSProperties = {
    position: 'absolute',
    borderRadius: '50%',
    transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'transparent' }}>
      <div style={{ position: 'relative', width: '220px', height: '220px', perspective: '1000px' }}>
        
        {/* Prato de Madeira (Base Elegante) */}
        <div style={{
          ...layerBase,
          width: '240px', height: '240px',
          background: 'linear-gradient(135deg, #422006, #2d1604)',
          boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
          border: '2px solid #5a3111',
          zIndex: 0
        }} />

        {/* Crust / Borda */}
        <div style={{
          ...layerBase,
          width: '210px', height: '210px',
          background: 'linear-gradient(145deg, #f59e0b, #d97706)',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2), 0 5px 15px rgba(0,0,0,0.3)',
          transform: step >= 0 ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.8)',
          opacity: step >= 0 ? 1 : 0,
          zIndex: 1
        }} />

        {/* Dough / Massa interna */}
        <div style={{
          ...layerBase,
          width: '180px', height: '180px',
          background: '#fcd34d',
          boxShadow: 'inset 0 0 10px rgba(217, 119, 6, 0.4)',
          transform: step >= 0 ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.8)',
          opacity: step >= 0 ? 1 : 0,
          zIndex: 2
        }} />
        
        {/* Sauce / Molho */}
        <div style={{
          ...layerBase, 
          width: '166px', height: '166px',
          background: 'radial-gradient(ellipse at center, #ef4444 0%, #b91c1c 100%)',
          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.4)',
          transform: step >= 1 ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.5)',
          opacity: step >= 1 ? 1 : 0,
          zIndex: 3
        }} />
        
        {/* Cheese / Queijo Derretido */}
        <div style={{
          ...layerBase, 
          width: '154px', height: '154px',
          background: 'radial-gradient(circle at 30% 30%, #fef08a, #facc15)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transform: step >= 2 ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.5)',
          opacity: step >= 2 ? 0.95 : 0,
          zIndex: 4
        }} />
        
        {/* Pepperoni */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
          {[
            { top: '30%', left: '40%' }, { top: '60%', left: '30%' },
            { top: '45%', left: '65%' }, { top: '75%', left: '55%' },
            { top: '25%', left: '65%' }, { top: '70%', left: '75%' },
            { top: '55%', left: '20%' }, { top: '35%', left: '25%' },
          ].map((pos, i) => (
             <div key={`pep-${i}`} style={{
               position: 'absolute',
               borderRadius: '50%',
               width: '26px', height: '26px', 
               background: 'linear-gradient(135deg, #dc2626, #991b1b)', 
               top: pos.top, left: pos.left,
               boxShadow: '1px 2px 3px rgba(0,0,0,0.2)',
               border: '1px solid #7f1d1d',
               transform: step >= 3 ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -100px) scale(0)',
               opacity: step >= 3 ? 1 : 0, 
               transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
               transitionDelay: step >= 3 ? `${i * 0.08}s` : '0s'
             }} />
          ))}
        </div>

        {/* Fatias de Cebola Roxa */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 6 }}>
          {[
            { top: '40%', left: '50%', rot: '15deg' },
            { top: '65%', left: '45%', rot: '-45deg' },
            { top: '30%', left: '35%', rot: '60deg' },
            { top: '50%', left: '75%', rot: '-10deg' },
          ].map((pos, i) => (
             <div key={`onion-${i}`} style={{
               position: 'absolute',
               borderRadius: '50%',
               width: '28px', height: '14px', 
               border: '2px solid #a21caf',
               top: pos.top, left: pos.left,
               transform: step >= 4 ? `translate(-50%, -50%) rotate(${pos.rot}) scale(1)` : `translate(-50%, -50%) rotate(${pos.rot}) scale(0)`,
               opacity: step >= 4 ? 0.9 : 0, 
               transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
               transitionDelay: step >= 4 ? `${i * 0.12}s` : '0s'
             }} />
          ))}
        </div>

        {/* Manjericão */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 7 }}>
          {[
            { top: '50%', left: '50%', rot: '0deg' },
            { top: '25%', left: '50%', rot: '45deg' },
            { top: '75%', left: '40%', rot: '-30deg' },
            { top: '45%', left: '25%', rot: '70deg' },
            { top: '60%', left: '60%', rot: '120deg' },
          ].map((pos, i) => (
             <div key={`basil-${i}`} style={{
               position: 'absolute',
               borderRadius: '12px 0 12px 0',
               width: '18px', height: '18px', 
               background: 'linear-gradient(135deg, #22c55e, #166534)', 
               top: pos.top, left: pos.left,
               boxShadow: '1px 2px 4px rgba(0,0,0,0.3)',
               transform: step >= 5 ? `translate(-50%, -50%) rotate(${pos.rot}) scale(1)` : `translate(-50%, -80px) rotate(${pos.rot}) scale(0)`, 
               opacity: step >= 5 ? 1 : 0, 
               transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
               transitionDelay: step >= 5 ? `${i * 0.1}s` : '0s'
             }} />
          ))}
        </div>

      </div>
    </div>
  );
}