'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Navbar.module.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pool', href: '#pool' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.inner}>
          
          <a href="#home" className={styles.logo}>
            {/* White background wrapper added here */}
            <div className={styles.logoWrapper}>
              <Image
                src="/images/logo.jpg"
                alt="Amrutha Plumbing Solutions"
                width={180}
                height={60}
                className={styles.logoImage}
                priority
              />
            </div>
          </a>

          <nav className={`${styles.navLinks} ${menuOpen ? styles.open : ''}`}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={styles.link}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+919746172842"
              className={styles.cta}
              onClick={() => setMenuOpen(false)}
            >
              Call Now
            </a>
          </nav>

          <div className={styles.actions}>
            <button
              className={styles.menuBtn}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span className={menuOpen ? styles.bar1 : ''}></span>
              <span className={menuOpen ? styles.bar2 : ''}></span>
              <span className={menuOpen ? styles.bar3 : ''}></span>
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
}