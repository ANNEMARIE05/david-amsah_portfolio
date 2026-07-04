'use client';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Services.module.css';
import { Briefcase, TrendingUp, ShoppingBag, CreditCard } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const iconeMappe = {
  Briefcase: Briefcase,
  TrendingUp: TrendingUp,
  ShoppingBag: ShoppingBag,
  CreditCard: CreditCard
};

export default function Services() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.services || donneesPortfolio.fr.services;

  const sectionRef = useRef(null);
  const grilleRef = useRef(null);

  useEffect(() => {
    const elSection = sectionRef.current;
    const elGrille = grilleRef.current;

    gsap.fromTo(
      elGrille.children,
      { opacity: 0, y: 50 },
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
  }, []);

  return (
    <section id="services" ref={sectionRef} className={`section ${styles.servicesSection}`}>
      <div className="conteneur">
        
        {/* Services Header */}
        <div className={styles.enteteServices}>
          <div>
            <span className="badge-label">{t.badge}</span>
            <h2 className="titre-section" style={{ margin: 0 }}>{t.titre}</h2>
          </div>
          <p className={styles.descriptionIntro}>{t.description}</p>
        </div>

        {/* Services Grid */}
        <div ref={grilleRef} className={styles.grilleServices}>
          {t.liste.map((service, index) => {
            const Icone = iconeMappe[service.icone] || Briefcase;
            return (
              <div key={index} className={styles.carteService}>
                <div className={styles.iconeWrapper}>
                  <Icone size={32} />
                </div>
                <h3 className={styles.titreCard}>{service.titre}</h3>
                <p className={styles.texteCard}>{service.description}</p>
                <div className={styles.plusBouton}>+</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
