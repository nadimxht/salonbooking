// app/page.tsx
'use client';

import React from 'react';
import BookingForm from '@/components/BookingForm';
import ScrollReveal from '@/components/ScrollReveal';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      {/* Native Scroll Reveal Micro-Interaction Observer Engine */}
      <ScrollReveal />

      {/* Fixed Navigation Layout */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <span className={styles.logo}>9CraftStudio</span>
          <div className={styles.navLinks}>
            <a href="#about">The Space</a>
            <a href="#looks">Atmosphere</a>
            <a href="#gallery">The Philosophy</a>
            <a href="#nails">Nail Architecture</a>
          </div>
          <a href="#book" className={styles.navBtn}>Reserve Seat</a>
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
        </video>
        <div className={styles.heroOverlay} />
        <div className={styles.heroSplitLayout}>
          <div className={styles.heroContent}>
            <span className={styles.sectionLabel}>Bespoke Hair Design</span>
            <h1>Elevate your hair.<br />Define your <span>vibe</span>.</h1>
            <p className="revealHidden">
              We view structural hair design and custom geometry as personal forms of architecture. 
              Our space operates strictly by private appointment, ensuring an uninterrupted, 
              collaborative session tailored entirely to your personal identity.
            </p>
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
            <span className={styles.sectionLabel}>01 / Spatial Intent</span>
            <h3>Settle Into Pure Minimalism</h3>
            <p className="revealHidden">
              Our studio layout provides a quiet, intentional sanctuary from the fast-paced 
              rhythms of the outside city. We consciously bypassed the standard, crowded salon 
              floor template to create an environment rooted in absolute clarity.
            </p>
            <p className={`${styles.secondaryDetail} revealHidden delay-100`}>
              Every styling capsule is widely separated to guarantee complete conversational privacy, 
              undivided artist focus, and low-sensory comfort during your transformation process.
            </p>
          </div>
          <div className={styles.mediaFrame}>
            <img src="/studio-interior.jpg" alt="Minimalist Salon Studio Interior Design" />
          </div>
        </div>
      </section>

      {/* Section 3: Dual Video Atmosphere Reel */}
      <section id="looks" className={styles.videoGridSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>02 / Technical Motion</span>
          <h2>Atmosphere & Styling Cadence</h2>
          <p className="revealHidden">A raw, close-up look into our live chemical compositions, precise dry-cutting, and organic styling finishes.</p>
        </div>
        <div className={styles.dualVideoGrid}>
          <div className={styles.videoCard}>
            <video src="/showcase-video-1.mp4" autoPlay loop muted playsInline />
            <div className={styles.videoMeta}>Aesthetic Texture Mapping</div>
          </div>
          <div className={styles.videoCard}>
            <video src="/showcase-video-2.mp4" autoPlay loop muted playsInline />
            <div className={styles.videoMeta}>Dimensional Balance & Tinting</div>
          </div>
        </div>
      </section>

      {/* Section 4: Alternating Editorial Showcase (The Service Experience) */}
      <section id="gallery" className={styles.showcaseSection} style={{ backgroundColor: '#FFFFFF' }}>
        <div className={styles.editorialGrid}>
          <div className={styles.mediaFrame}>
            <img src="/studio-session.jpg" alt="Stylist Executing Precision Hair Painting" />
          </div>
          <div className={styles.editorialText}>
            <span className={styles.sectionLabel}>03 / Compound Integrity</span>
            <h3>Premium Organic Color Chemistry</h3>
            <p className="revealHidden">
              True beauty shouldn't come at the cost of structural biological health. We do not tolerate 
              harsh, aggressive stripping agents or ammonia-heavy formulas that weaken the hair core over time.
            </p>
            <p className={`${styles.secondaryDetail} revealHidden delay-100`}>
              Our curated backbar treatments are infused with botanical lipid protections, pure proteins, 
              and cold-pressed oils. This advanced formulation actively restores hair elasticity, ensures long-term 
              color retention, and creates a dense, light-reflective gloss finish.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: The Nail Atelier */}
      <section id="nails" className={styles.showcaseSection} style={{ backgroundColor: '#FAF9F6', borderTop: '1px solid var(--border-stroke)' }}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>04 / Linear Extensions</span>
          <h2>The Nail Atelier Counter</h2>
          <p className="revealHidden">Where advanced non-invasive Russian cuticle care merges with clean, hand-painted structural artistry.</p>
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
        
      </section>
      
      {/* Section 6: Deep Interactive Booking Section */}
      <section id="book" className={styles.bookingSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>05 / Micro-Scheduling</span>
          <h2>Reserve Your Chair Experience</h2>
          <p className="revealHidden">Select your treatment and explore open slots on our 7-day matrix grid below. Your confirmation details will stream directly to your WhatsApp profile.</p>
        </div>
        <div className={styles.interactiveFormWrapper}>
          <BookingForm />
        </div>
      </section>

      {/* Global Minimal Footer */}
      <footer className={styles.footer}>
        <div>9CraftStudio — Private Salon Architecture</div>
        <p className="revealHidden">© 2026 Crafted with absolute precision. All business data synchronized via live cloud matrix streams.</p>
      </footer>
    </div>
  );
}