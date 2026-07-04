'use client';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Skills.module.css';
import { BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Skills() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.competences || donneesPortfolio.fr.competences;

  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const elSection = sectionRef.current;
    const elLeft = leftColRef.current;
    const elRight = rightColRef.current;

    gsap.fromTo(
      elLeft.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: elSection,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(
      elRight.children,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: elSection,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="competences" ref={sectionRef} className={`section ${styles.skillsSection}`}>
      <div className="conteneur">
        
        {/* Skills Header */}
        <div style={{ marginBottom: '60px' }}>
          <span className="badge-label">{t.badge}</span>
          <h2 className="titre-section" style={{ margin: 0 }}>{t.titre}</h2>
        </div>

        {/* Skills Grid */}
        <div className={styles.grilleSkills}>
          
          {/* Left Column: Skill Categories */}
          <div ref={leftColRef} className={styles.listeCategories}>
            {t.liste.map((cat, index) => (
              <div key={index} className={styles.categorieCard}>
                <h3 className={styles.categorieTitre}>{cat.categorie}</h3>
                <div className={styles.tagsWrapper}>
                  {cat.elements.map((elem, idx) => (
                    <span key={idx} className={styles.tag}>{elem}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Languages / Langues */}
          <div ref={rightColRef} className={styles.colonneDroite}>
            
            <div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: 'var(--text-dark)',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <BookOpen size={22} style={{ color: 'var(--primary-color)' }} /> 
                {langue === 'en' ? 'Languages' : 'Langues'}
              </h3>
              
              <div className={styles.langueCard}>
                {t.langues && t.langues.map((lang, index) => (
                  <div key={index} className={styles.langueItem}>
                    <span className={styles.langueNom}>{lang.langue}</span>
                    <span className={styles.langueNiveau}>{lang.niveau}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
