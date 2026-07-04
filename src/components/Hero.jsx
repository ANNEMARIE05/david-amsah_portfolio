'use client';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Hero.module.css';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.hero || donneesPortfolio.fr.hero;

  const conteneurRef = useRef(null);
  const cursiveRef = useRef(null);
  const titreRef = useRef(null);
  const descRef = useRef(null);
  const actionsRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const cadreDecorRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(cursiveRef.current, { opacity: 0, y: 30, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.8 })
      .fromTo(titreRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .fromTo(descRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
      .fromTo(actionsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .fromTo(imageWrapperRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1 }, '-=1')
      .fromTo(cadreDecorRef.current, { opacity: 0, rotate: -20 }, { opacity: 0.85, rotate: -10, duration: 1.2 }, '-=1');

    // Animating shape borders
    gsap.to(cadreDecorRef.current, {
      borderRadius: '50% 40% 60% 40% / 40% 60% 30% 50%',
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }, []);

  return (
    <section id="accueil" className={styles.heroSection} ref={conteneurRef}>
      <div className={styles.decorations}>
        <div className={styles.blobBleu}></div>
        <div className={styles.blobOrange}></div>
      </div>
      
      <div className="conteneur">
        <div className={styles.conteneurHero}>
          <div className={styles.texteHero}>
            <span ref={cursiveRef} className={styles.cursive}>
              {t.bienvenue} David-Alexandre
            </span>
            <h1 ref={titreRef} className={styles.titre}>
              {t.titrePrincipal}
            </h1>
            <p ref={descRef} className={styles.description}>
              {t.description}
            </p>
            <div ref={actionsRef} className={styles.actions}>
              <a href="#projets" className={styles.boutonPrincipal}>
                {t.boutonCta} <ArrowRight size={18} />
              </a>
              <a href="#contact" className={styles.boutonSecondaire}>
                {t.boutonContact}
              </a>
            </div>
          </div>

          <div className={styles.imageHeroCol}>
            <div ref={cadreDecorRef} className={styles.cadreDecor}></div>
            <div ref={imageWrapperRef} className={styles.imageWrapper}>
              <img 
                src="/photo_profil.jpg" 
                alt="David-Alexandre" 
                className={styles.imageProfil}
              />
            </div>
            <div className={styles.pointsDecor}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
