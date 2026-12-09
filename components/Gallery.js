'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

// Generate an array of 5 images for a specific folder
const getImages = (folder) => [
  `/images/${folder}/image1.jpeg`,
  `/images/${folder}/image2.jpeg`,
  `/images/${folder}/image3.jpeg`,
  `/images/${folder}/image4.jpeg`,
  `/images/${folder}/image5.jpeg`,
];

const items = [
  { 
    images: getImages('bathroom-vanity'), 
    label: 'Bathroom / Vanity Installation', 
    category: 'Bathroom' 
  },
  { 
    images: getImages('shower'), 
    label: 'Shower Installation', 
    category: 'Shower' 
  },
  { 
    images: getImages('concealed'), 
    label: 'Concealed Plumbing & Fittings', 
    category: 'Concealed' 
  },
  { 
    images: getImages('wc-sanitary'), 
    label: 'WC & Sanitary Installation', 
    category: 'Sanitary' 
  },
  { 
    images: getImages('kitchen'), 
    label: 'Kitchen Plumbing Solutions', 
    category: 'Kitchen' 
  },
];

export default function Gallery() {
  // Tracks the active slide index for each card individually
  const [currentSlides, setCurrentSlides] = useState({});

  const nextSlide = (e, cardIndex, totalImages) => {
    e.preventDefault();
    setCurrentSlides((prev) => ({
      ...prev,
      [cardIndex]: ((prev[cardIndex] || 0) + 1) % totalImages,
    }));
  };

  const prevSlide = (e, cardIndex, totalImages) => {
    e.preventDefault();
    setCurrentSlides((prev) => ({
      ...prev,
      [cardIndex]: ((prev[cardIndex] || 0) - 1 + totalImages) % totalImages,
    }));
  };

  return (
    <section id="gallery" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Our Work Gallery</h2>
        <p className={styles.subtitle}>
          Bathroom & Shower Plumbing · Kitchen Plumbing · Sanitary & WC Installation
        </p>
        <div className={styles.grid}>
          {items.map((item, i) => {
            const activeIndex = currentSlides[i] || 0;

            return (
              <div key={i} className={styles.card}>
                <div className={styles.imageWrap}>
                  
                  {/* Render all 5 images for this card */}
                  {item.images.map((imgSrc, slideIndex) => (
                    <div
                      key={imgSrc}
                      className={
                        slideIndex === activeIndex
                          ? styles.slideActive
                          : styles.slide
                      }
                    >
                      <Image
                        src={imgSrc}
                        alt={`${item.label} ${slideIndex + 1}`}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={styles.image}
                      />
                    </div>
                  ))}

                  {/* Slider Arrows */}
                  <button
                    className={styles.arrowLeft}
                    onClick={(e) => prevSlide(e, i, item.images.length)}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    className={styles.arrowRight}
                    onClick={(e) => nextSlide(e, i, item.images.length)}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                  
                  {/* Slider Dots */}
                  <div className={styles.dots}>
                    {item.images.map((_, dotIndex) => (
                      <span
                        key={dotIndex}
                        className={
                          dotIndex === activeIndex
                            ? styles.dotActive
                            : styles.dot
                        }
                      />
                    ))}
                  </div>
                </div>

                <div className={styles.meta}>
                  <span className={styles.tag}>{item.category}</span>
                  <p>{item.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}