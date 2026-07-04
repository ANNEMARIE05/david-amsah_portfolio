'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { donneesPortfolio } from '@/utils/donneesPortfolio';
import styles from './Contact.module.css';
import { Phone } from 'lucide-react';
import axios from 'axios';

export default function Contact() {
  const langue = useSelector((state) => state.langue.langue) || 'fr';
  const t = donneesPortfolio[langue]?.contact || donneesPortfolio.fr.contact;

  const [formulaire, setFormulaire] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });

  const [statut, setStatut] = useState({
    chargement: false,
    succes: false,
    erreur: false
  });

  const handleChange = (e) => {
    setFormulaire({
      ...formulaire,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatut({ chargement: true, succes: false, erreur: false });
    
    try {
      const response = await axios.post('/api/contact', formulaire);
      if (response.data.success) {
        setStatut({ chargement: false, succes: true, erreur: false });
        setFormulaire({ nom: '', email: '', sujet: '', message: '' });
      } else {
        setStatut({ chargement: false, succes: false, erreur: true });
      }
    } catch (err) {
      setStatut({ chargement: false, succes: false, erreur: true });
    }
  };

  const formattedWhatsappMsg = encodeURIComponent(t.whatsappMsg);
  const whatsappUrl = `https://wa.me/212603804825?text=${formattedWhatsappMsg}`;

  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className="conteneur">
        
        <div className={styles.grilleContact}>
          
          {/* Left Column: Direct info & Whatsapp */}
          <div className={styles.infosCol}>
            <div>
              <span className="badge-label">{t.badge}</span>
              <h2 className="titre-section" style={{ margin: 0 }}>{t.titre}</h2>
            </div>
            
            <p className={styles.description}>
              {langue === 'fr' 
                ? "N'hésitez pas à me contacter via le formulaire ou directement sur WhatsApp. Je répondrai dans les plus brefs délais."
                : "Feel free to reach out via the form or directly on WhatsApp. I will respond as soon as possible."}
            </p>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.whatsappCarton}>
              <Phone size={24} /> {t.whatsapp}
            </a>
          </div>

          {/* Right Column: Contact form */}
          <div className={styles.formulaireCarton}>
            <form onSubmit={handleSubmit} className={styles.formulaire}>
              
              {statut.succes && (
                <div className={`${styles.statutMsg} ${styles.succes}`}>
                  {t.succes}
                </div>
              )}

              {statut.erreur && (
                <div className={`${styles.statutMsg} ${styles.erreur}`}>
                  {t.erreur}
                </div>
              )}

              <div className={styles.formGroupe}>
                <label className={styles.label}>{t.labels.nom}</label>
                <input 
                  type="text" 
                  name="nom" 
                  value={formulaire.nom} 
                  onChange={handleChange} 
                  required 
                  className={styles.input}
                  placeholder={langue === 'fr' ? 'Ex. Jean Martin' : 'e.g. John Doe'}
                />
              </div>

              <div className={styles.formGroupe}>
                <label className={styles.label}>{t.labels.email}</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formulaire.email} 
                  onChange={handleChange} 
                  required 
                  className={styles.input}
                  placeholder="nom@exemple.com"
                />
              </div>

              <div className={styles.formGroupe}>
                <label className={styles.label}>{t.labels.sujet}</label>
                <input 
                  type="text" 
                  name="sujet" 
                  value={formulaire.sujet} 
                  onChange={handleChange} 
                  required 
                  className={styles.input}
                  placeholder={langue === 'fr' ? 'Opportunité, Collaboration...' : 'Opportunity, Collaboration...'}
                />
              </div>

              <div className={styles.formGroupe}>
                <label className={styles.label}>{t.labels.message}</label>
                <textarea 
                  name="message" 
                  value={formulaire.message} 
                  onChange={handleChange} 
                  required 
                  className={styles.textarea}
                  placeholder={langue === 'fr' ? 'Votre message ici...' : 'Your message here...'}
                />
              </div>

              <button 
                type="submit" 
                disabled={statut.chargement} 
                className={styles.boutonEnvoi}
              >
                {statut.chargement ? (langue === 'fr' ? 'Envoi...' : 'Sending...') : t.bouton}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
