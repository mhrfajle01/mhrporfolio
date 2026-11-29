import { useLocation } from 'react-router-dom';
import './animations.css';

export default function PageTransition({ children }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="anim-page">
      {children}
    </div>
  );
}
