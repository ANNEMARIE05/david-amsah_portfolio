'use client';

import { useSelector } from 'react-redux';

export default function Footer() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const annee = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: '#0c153b',
      color: '#fff',
      padding: '40px 0',
      textAlign: 'center',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div className="conteneur">
        <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '16px' }}>
          D<span style={{ color: 'var(--secondary-color)' }}>AN</span>
        </h3>
        <p style={{ fontSize: '14px', color: '#aab4cc', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>
          {langue === 'fr' 
            ? 'Spécialiste de la transformation digitale et du développement de produits innovants.' 
            : 'Specialist in digital transformation and innovative product development.'}
        </p>
        <div style={{ fontSize: '13px', color: '#69758f' }}>
          &copy; {annee} N'GUESSAN AMSAH DAVID-ALEXANDRE. {langue === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
}
