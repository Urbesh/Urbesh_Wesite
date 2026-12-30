import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useHeroScroll } from '../../context/HeroScrollContext';
import './HeroIntro.css';

/**
 * Reusable Phase 3 HeroIntro component.
 * Renders the introductory label, short biography paragraph, and primary/secondary
 * CTA buttons in the left-side negative space directly beneath URBESH.
 */
export function HeroIntro({ onNavigate, children, className = '' }) {
  const heroScroll = useHeroScroll();
  const fallback = useMotionValue(0);
  const progress = heroScroll ?? fallback;

  const x = useTransform(progress, [0, 0.46], ['0vw', '-18vw']);
  const opacity = useTransform(progress, [0.04, 0.38], [1, 0]);

  const handleSectionClick = (event, section) => {
    event.preventDefault();
    onNavigate?.(section);
  };

  return (
    <div className={`hero-intro ${className}`.trim()}>
      <motion.div style={{ x, opacity }}>
        <p className="hero-intro__eyebrow">
          <span className="hero-intro__dot" aria-hidden="true" />
          <span className="hero-intro__label">HELLO, I&apos;M URBESH.</span>
        </p>

        <p className="hero-intro__description">
          I’m an AI and machine learning engineer who loves data and Formula 1. I build tools that search lectures offline and models that predict the next lap.
        </p>

        <div className="hero-intro__actions">
          <a
            href="#work"
            className="hero-intro__cta hero-intro__cta--primary"
            onClick={(e) => handleSectionClick(e, 'WORK')}
          >
            <span>EXPLORE MY WORK</span>
            <span className="hero-intro__cta-arrow" aria-hidden="true">
              <ArrowRight size={14} strokeWidth={2.25} />
            </span>
          </a>

          <a
            href="#contact"
            className="hero-intro__cta hero-intro__cta--secondary"
            onClick={(e) => handleSectionClick(e, 'CONTACT')}
          >
            <span>LET&apos;S CONNECT</span>
          </a>
        </div>

        {children}
      </motion.div>
    </div>
  );
}

export default HeroIntro;
