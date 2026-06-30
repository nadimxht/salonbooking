// app/page.tsx
import React from 'react';
import BookingForm from '@/components/BookingForm';
import styles from './page.module.css';

export default function Home() {
  return (
    <div>
      {/* Navigation Layout */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <span className={styles.logo}>9CraftStudio</span>
          <div className={styles.navLinks}>
            <a href="#about">The Studio</a>
            <a href="#gallery">Gallery Experience</a>
            <a href="#book">Reservations</a>
          </div>
          <a href="#book" className={styles.navBtn}>Book Seat</a>
        </div>
      </nav>

      {/* Section 1: Cinematic Ambient Video Hero */}
     <header className={styles.hero}>
  <video 
    className={styles.heroVideoBackground} 
    autoPlay 
    loop 
    muted 
    playsInline
    preload="auto"
  >
    <source src="/hero-clip.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <div className={styles.heroOverlay} />
  <div className={styles.heroSplitLayout}>
  <div className={styles.heroContent}>
    <h1>Elevate your hair.<br />Define your <span>vibe</span>.</h1>
    <p>Bespoke modern hair art tailored entirely to you.</p>
  </div>
  <div className={styles.heroFormContainer}>
            <BookingForm />
          </div>
  </div>
</header>
      {/* Section 2: Split Scroll Showcase (The Studio) */}
      <section id="about" className={styles.showcaseSection}>
        <div className={styles.editorialGrid}>
          <div className={styles.editorialText}>
            <h3>Settle Into Pure Minimalism</h3>
            <p>
              Our studio space provides a quiet, peaceful sanctuary from the busy city outside. 
              Every styling chair is spaced widely apart to ensure privacy and focus during your session.
            </p>
          </div>
          <div className={styles.mediaFrame}>
            {/* Replace /studio-interior.jpg with your photo path */}
            <img src="/studio-interior.jpg" alt="L'Atelier Salon Studio Interior Design" />
          </div>
        </div>
      </section>
<section id="looks" className={styles.videoGridSection}>
        <div className={styles.sectionHeader}>
          <h2>Atmosphere & Styling Motion</h2>
          <p>Watch our styling sessions and technical processes in motion.</p>
        </div>
        <div className={styles.dualVideoGrid}>
          <div className={styles.videoCard}>
            <video src="/showcase-video-1.mp4" autoPlay loop muted playsInline />
          </div>
          <div className={styles.videoCard}>
            <video src="/showcase-video-2.mp4" autoPlay loop muted playsInline />
          </div>
        </div>
      </section>

      {/* Section 3: Alternating Editorial Showcase (The Service Experience) */}
      <section id="gallery" className={styles.showcaseSection} style={{ backgroundColor: '#FFF' }}>
        <div className={styles.showcaseSection}>
          <div className={styles.editorialGrid}>
            <div className={styles.mediaFrame}>
              {/* Replace /styling-session.jpg with your photo path */}
              <img src="/studio-session.jpg" alt="Stylist Working at Hair Station" />
            </div>
            <div className={styles.editorialText}>
              <h3>Premium Organic Color Systems</h3>
              <p>
                We do not use harsh chemicals. Our boutique formulas are infused with premium protective ingredients 
                designed to boost structural hair health, thickness, and mirror-like shine.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="nails" className={styles.showcaseSection} style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #EAE6DF' }}>
        <div className={styles.sectionHeader}>
          <h2>The Nail Atelier</h2>
          <p>Precision Russian cuticle care, structured extensions, and custom minimalist design work.</p>
        </div>

        {/* 3 Video Nail Showcase Grid */}
        <div className={styles.nailsGrid}>
          <div className={styles.videoCard}>
            <video src="/nail-video-1.mp4" autoPlay loop muted playsInline preload="auto" />
          </div>
          <div className={styles.videoCard}>
            <video src="/nail-video-2.mp4" autoPlay loop muted playsInline preload="auto" />
          </div>
          <div className={styles.videoCard}>
            <video src="/nail-video-3.mp4" autoPlay loop muted playsInline preload="auto" />
          </div>
        </div>

        {/* Dedicated Nail Artist Feature Card */}
        <div className={styles.artistSection}>
          <div className={styles.artistCard}>
            <div className={styles.artistImageFrame}>
              <img src="/nail-artist.jpg" alt="Lead Nail Artist" />
            </div>
            <h4>Maya Celina</h4>
            <p>Master Nail Architect</p>
          </div>
          <div className={styles.editorialText}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#B59A72', display: 'block', marginBottom: '8px' }}>Meet Your Artist</span>
            <h3>Sculpted Gel Extensions & Clean Line Art</h3>
            <p>
              Maya specializes in high-durability structured overlays, precise Russian manicures, and pristine, minimalist hand-painted line work. Utilizing premium hypoallergenic gel-X systems, she builds nail enhancements engineered to preserve natural nail structure while delivering an uncompromised editorial finish.
            </p>
            <a href="#book" className={styles.navBtn} style={{ display: 'inline-block', marginTop: '24px' }}>Secure A Chair With Maya</a>
          </div>
        </div>
      </section>
      
      {/* Section 4: Deep Interactive Booking Section */}
      <section id="book" className={styles.bookingSection}>
        <div className={styles.sectionHeader}>
          <h2>Reserve Your Chair Experience</h2>
          <p>Real-time slot tracking. Approvals are triggered immediately via WhatsApp.</p>
        </div>
        <BookingForm />
      </section>

      {/* Global Minimal Footer */}
      <footer className={styles.footer}>
        © 2026 L'Atelier Studio. Crafted with absolute precision.
      </footer>
    </div>
  );
}