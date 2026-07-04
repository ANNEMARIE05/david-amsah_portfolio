'use client';

import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './BoutonsFlottants.module.css';
import { ArrowUp, MessageCircle } from 'lucide-react';

export default function BoutonsFlottants() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.contact || donneesPortfolio.fr.contact;

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const remonterHaut = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const formattedMsg = encodeURIComponent(t.whatsappMsg);
  const whatsappUrl = `https://wa.me/212603804825?text=${formattedMsg}`;

  return (
    <div className={styles.conteneurFlottant}>
      {/* Scroll to top button */}
      <button 
        className={`${styles.boutonFlottant} ${styles.boutonHaut} ${visible ? styles.boutonHautVisible : ''}`} 
        onClick={remonterHaut}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>

      {/* Floating WhatsApp button */}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`${styles.boutonFlottant} ${styles.boutonWhatsapp}`}
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
