// components/ScrollReveal.tsx
'use client';

import React, { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    const observerOptions = {
      root: null, // Binds to the main window viewport
      rootMargin: '0px 0px -10% 0px', // Triggers slightly before the element clears the bottom
      threshold: 0.05, // Runs as soon as 5% of the target becomes visible
    };

    const handleIntersect = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealVisible');
          observer.unobserve(entry.target); // Stops observing once revealed to save system memory
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    
    // Select all elements marked for revelation animations
    const targetElements = document.querySelectorAll('.revealHidden');
    targetElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null; // This is a utility engine component; it does not render HTML markup
}