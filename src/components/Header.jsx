'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { basculerLangue } from '@/store/langSlice';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Header.module.css';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const dispatch = useDispatch();
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.navigation || donneesPortfolio.fr.navigation;
  
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleLang = () => {
    dispatch(basculerLangue());
  };

  return (
    <header className={`${styles.entete} ${scrolled ? styles.scrolled : ''}`}>
      <div className="conteneur">
        <nav className={styles.navigation}>
          {/* Logo styled like eduAct */}
          <div className={styles.logo}>
            D<span className={styles.logoAccent}>AN</span>
          </div>

          {/* Desktop links */}
          <div className={styles.liensNav}>
            <a href="#accueil" className={styles.lien}>{t.accueil}</a>
            <a href="#apropos" className={styles.lien}>{t.aPropos}</a>
            <a href="#services" className={styles.lien}>{t.services}</a>
            <a href="#projets" className={styles.lien}>{t.projets}</a>
            <a href="#parcours" className={styles.lien}>{t.parcours}</a>
            <a href="#contact" className={styles.lien}>{t.contact}</a>
          </div>

          {/* Actions: Lang selector + CV + Contact button */}
          <div className={styles.actions}>
            <button className={styles.selecteurLangue} onClick={handleToggleLang}>
              {langue === 'fr' ? 'EN' : 'FR'}
            </button>
            <a href="/cv.pdf" download className={styles.boutonCv}>
              {langue === 'fr' ? 'Télécharger le CV' : 'Download CV'}
            </a>
            <a href="#contact" className={styles.boutonContact}>
              {t.boutonContact}
            </a>
            <button 
              className={styles.declencheurMobile} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.menuMobile} ${mobileMenuOpen ? styles.menuMobileOuvert : ''}`}>
        <a href="#accueil" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.accueil}</a>
        <a href="#apropos" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.aPropos}</a>
        <a href="#services" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.services}</a>
        <a href="#projets" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.projets}</a>
        <a href="#parcours" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.parcours}</a>
        <a href="#contact" className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>{t.contact}</a>
        <a href="/cv.pdf" download className={styles.lienMobile} onClick={() => setMobileMenuOpen(false)}>
          {langue === 'fr' ? 'Télécharger le CV' : 'Download CV'}
        </a>
      </div>
    </header>
  );
}
