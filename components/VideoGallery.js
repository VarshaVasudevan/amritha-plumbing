'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './VideoGallery.module.css';

const videos = [
  {
    id: 1,
    title: 'Bathroom Plumbing',
    category: 'Bathroom',
    src: '/videos/bathroom-vanity1.mp4', 
  },
  {
    id: 2,
    title: 'Shower Installation',
    category: 'Shower',
    src: '/videos/shower.mp4',
  },
  {
    id: 3,
    title: 'Kitchen Plumbing',
    category: 'Kitchen',
    src: '/videos/kitchen.mp4',
  },
  {
    id: 4,
    title: 'Swimming Pool Plumbing',
    category: 'Pool',
    src: '/videos/pool.mp4',
  },
];

export default function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState(null);
  const videoRefs = useRef([]);

  // Force autoplay on all videos when mounted
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) {
        video.play().catch((error) => {
          console.log("Autoplay prevented by browser:", error);
        });
      }
    });
  }, []);

  return (
    <section id="videos" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Video Gallery</h2>
        <p className={styles.subtitle}>
          Watch our professional plumbing installations in action
        </p>

        <div className={styles.grid}>
          {videos.map((vid, index) => (
            <div key={vid.id} className={styles.card}>
              <div className={styles.videoWrap}>
                
                {/* EVERY video now auto-plays muted in the grid */}
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  src={vid.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className={styles.previewVideo}
                />
                
                {/* The clickable overlay for the modal */}
                <div 
                  className={styles.overlayClick} 
                  onClick={() => setActiveVideo(vid.src)}
                >
                  <div className={styles.overlay}>
                    <span className={styles.tag}>{vid.category}</span>
                    <h3>{vid.title}</h3>
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      {activeVideo && (
        <div 
          className={styles.modal} 
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className={styles.closeBtn} 
              onClick={() => setActiveVideo(null)}
            >
              ✕
            </button>
            <video 
              src={activeVideo} 
              controls 
              autoPlay 
              className={styles.fullVideo}
            />
          </div>
        </div>
      )}
    </section>
  );
}