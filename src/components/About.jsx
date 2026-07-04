'use client';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './About.module.css';
import { Phone, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.aPropos || donneesPortfolio.fr.aPropos;

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const elSection = sectionRef.current;
    const elImage = imageRef.current;
    const elContent = contentRef.current;

    gsap.fromTo(
      elImage,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: {
          trigger: elSection,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(
      elContent.children,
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
  }, []);

  return (
    <section id="apropos" ref={sectionRef} className={`section ${styles.aboutSection}`}>
      <div className="conteneur">
        <div className={styles.conteneurAbout}>
          
          {/* Left: Content */}
          <div ref={contentRef} className={styles.detailsAbout}>
            <span className="badge-label">{t.badge}</span>
            <h2 className="titre-section">{t.titre}</h2>
            <p className={styles.texte}>{t.texte}</p>
            
            {/* Highlights Grid */}
            <div className={styles.grilleInfos}>
              {t.details.map((item, index) => (
                <div key={index} className={styles.elementInfo}>
                  <span className={styles.infoLabel}>{item.label}</span>
                  <span className={styles.infoValeur}>{item.valeur}</span>
                </div>
              ))}
            </div>

            {/* Special highlight box */}
            <div className={styles.carteSpeciale}>
              <div className={styles.iconeSpeciale}>
                <CheckCircle size={28} />
              </div>
              <div className={styles.texteSpeciale}>
                <h4>{t.carteInfo.titre}</h4>
                <p>{t.carteInfo.description}</p>
              </div>
            </div>

            {/* Signature & Contact Row */}
            <div className={styles.signatureRang}>
              <span className={styles.signatureNom}>David-Alexandre</span>
              <div className={styles.contactInfos}>
                <div className={styles.phoneIcon}>
                  <Phone size={20} />
                </div>
                <div>
                  <span className={styles.phoneLabel}>Contact direct</span>
                  <span className={styles.phoneNum}>{t.telephone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Beautiful Image wrapper */}
          <div ref={imageRef} className={styles.colonneImage}>
            <div className={styles.decorOrange}></div>
            <div className={styles.decorContour}></div>
            <div className={styles.imageWrapper}>
              <img 
                src="/photo_profil.jpg" 
                alt="David-Alexandre" 
                className={styles.imageAbout}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
