'use client';

import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Projects.module.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { animate, stagger } from 'animejs';

export default function Projects() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.projets || donneesPortfolio.fr.projets;

  const categoriesLocalisees = langue === 'en' 
    ? ["All", "Payment Systems", "E-commerce", "EdTech", "Finance"] 
    : ["Tous", "Monétique", "e-Commerce", "EdTech", "Finance"];

  const [activeFilter, setActiveFilter] = useState(langue === 'en' ? 'All' : 'Tous');
  const [currentPage, setCurrentPage] = useState(0);
  const cardsRef = useRef(null);

  // Sync active filter on language changes
  useEffect(() => {
    setActiveFilter(langue === 'en' ? 'All' : 'Tous');
  }, [langue]);

  const getProjetsFiltrés = () => {
    if (activeFilter === 'Tous' || activeFilter === 'All') {
      return t.liste;
    }
    // Handle both localized categories and internal mappings
    return t.liste.filter(p => {
      const matchFR = p.categorie === activeFilter;
      // English equivalents check
      const mapping = {
        "Payment Systems": "Monétique",
        "E-commerce": "e-Commerce",
        "EdTech": "EdTech",
        "Finance": "Finance"
      };
      const matchEN = p.categorie === mapping[activeFilter];
      return matchFR || matchEN;
    });
  };

  const projetsFiltrés = getProjetsFiltrés();
  const itemsPerPage = 3;
  const totalPages = Math.ceil(projetsFiltrés.length / itemsPerPage);

  const startIdx = currentPage * itemsPerPage;
  const visibleProjects = projetsFiltrés.slice(startIdx, startIdx + itemsPerPage);

  useEffect(() => {
    setCurrentPage(0);
    animateCards();
  }, [activeFilter]);

  useEffect(() => {
    animateCards();
  }, [currentPage]);


  const animateCards = () => {
    if (cardsRef.current && cardsRef.current.children.length > 0) {
      animate(cardsRef.current.children, {
        opacity: [0, 1],
        translateY: [30, 0],
        delay: stagger(100),
        duration: 0.8
      });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      setCurrentPage(0);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    } else {
      setCurrentPage(totalPages - 1);
    }
  };

  return (
    <section id="projets" className={`section ${styles.projectsSection}`}>
      <div className="conteneur">
        
        {/* Projects Header & Filters */}
        <div className={styles.enteteProjets}>
          <div>
            <span className="badge-label">{t.badge}</span>
            <h2 className="titre-section" style={{ margin: 0 }}>{t.titre}</h2>
          </div>
          
          <div className={styles.filtres}>
            {categoriesLocalisees.map((cat, idx) => (
              <button
                key={idx}
                className={`${styles.boutonFiltre} ${activeFilter === cat ? styles.boutonFiltreActif : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Container */}
        <div className={styles.sliderConteneur}>
          <div ref={cardsRef} className={styles.grilleProjets}>
            {visibleProjects.map((projet, idx) => (
              <div key={idx} className={styles.carteProjet}>
                <div className={styles.projetCorps}>
                  <span className={styles.projetCategorie}>{projet.categorie}</span>
                  <h3 className={styles.projetTitre}>{projet.titre}</h3>
                  <p className={styles.projetDescription}>{projet.description}</p>
                </div>
                <div className={styles.projetPied}>
                  {projet.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls if multiple pages */}
        {totalPages > 1 && (
          <div className={styles.controlesSlider}>
            <button className={styles.boutonCtrl} onClick={handlePrev} aria-label="Previous">
              <ArrowLeft size={20} />
            </button>
            <button className={styles.boutonCtrl} onClick={handleNext} aria-label="Next">
              <ArrowRight size={20} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
