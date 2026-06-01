import { Trophy, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="app-header">
      <div className="user-info">
        <div className="avatar">👤</div>
        <div>
          <h2>Olá, Arthur</h2>
          <p className="level-text">Nível 4 - Mestre da Pizza</p>
        </div>
      </div>
      <div className="gamification-badge">
        <Trophy size={18} color="#f97316" />
        <span>1.250 XP</span>
      </div>
    </header>
  );
}
