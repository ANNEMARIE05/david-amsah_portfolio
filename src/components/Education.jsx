'use client';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Education.module.css';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Education() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.parcours || donneesPortfolio.fr.parcours;

  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const elSection = sectionRef.current;
    const elLeft = leftColRef.current;
    const elRight = rightColRef.current;

    gsap.fromTo(
      elLeft.querySelectorAll(`.${styles.timelineItem}`),
      { opacity: 0, x: -30 },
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
    <section id="parcours" ref={sectionRef} className={`section ${styles.parcoursSection}`}>
      <div className="conteneur">
        
        {/* Parcours Header */}
        <div style={{ marginBottom: '60px' }}>
          <span className="badge-label">{t.badge}</span>
          <h2 className="titre-section" style={{ margin: 0 }}>{t.titre}</h2>
        </div>

        {/* Parcours Grid */}
        <div className={styles.grilleParcours}>
          
          {/* Left Column: Professional Experience */}
          <div>
            <h3 className={styles.colonneTitre}>
              <Briefcase size={22} /> {langue === 'en' ? 'Professional Experience' : 'Expérience Professionnelle'}
            </h3>
            
            <div ref={leftColRef} className={styles.timeline}>
              {t.experiences.map((exp, index) => (
                <div key={index} className={styles.timelineItem}>
                  <span className={styles.dateRang}>{exp.periode}</span>
                  <h4 className={styles.poste}>{exp.poste}</h4>
                  <span className={styles.entreprise}>{exp.entreprise}</span>
                  <ul className={styles.details}>
                    {exp.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                  <div className={styles.techList}>
                    {exp.technologies.map((tech, idx) => (
                      <span key={idx} className={styles.techTag}>{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div ref={rightColRef} className={styles.colonneDroite}>
            
            {/* Education Sub-col */}
            <div>
              <h3 className={styles.colonneTitre}>
                <GraduationCap size={24} /> {langue === 'en' ? 'Education' : 'Formations'}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {t.formations.map((form, index) => (
                  <div key={index} className={styles.educationItem}>
                    <h4 className={styles.diplome}>{form.diplome}</h4>
                    <span className={styles.ecole}>{form.ecole}</span>
                    <span className={styles.annee}>{form.annee}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Sub-col */}
            <div>
              <h3 className={styles.colonneTitre}>
                <Award size={24} /> Certifications
              </h3>
              
              <div className={styles.listeCertifs}>
                {t.certifications.map((cert, index) => (
                  <div key={index} className={styles.certifItem}>
                    <Award size={28} style={{ color: 'var(--secondary-color)' }} />
                    <div>
                      <span className={styles.certifNom}>{cert.nom}</span>
                      <span className={styles.certifOrganisme}>{cert.organisme}</span>
                    </div>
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
