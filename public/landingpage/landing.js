// Landing Page - Complete working version with images and GSAP animations
document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('[data-image-slider-init]');
  
  if (!slider) {
    console.error('Slider element not found');
    return;
  }

  // Load libraries
  Promise.all([
    import('https://esm.sh/gsap@3.12.2').then(m => {
      window.gsap = m.default || m;
      return m;
    }),
    import('https://esm.sh/gsap@3.12.2/TextPlugin.js').then(m => {
      if (window.gsap) {
        window.gsap.registerPlugin(m.default || m);
      }
      return m;
    })
  ]).then(() => {
    initializeLandingPage();
  }).catch(error => {
    console.error('Failed to load dependencies:', error);
    slider.style.opacity = '1';
    slider.style.background = 'black';
  });

  function initializeLandingPage() {
    const gsap = window.gsap;

    // Image collection
    const imageCollection = [
      "https://assets.codepen.io/7558/horror-01.jpg",
      "https://assets.codepen.io/7558/horror-02.jpg",
      "https://assets.codepen.io/7558/horror-03.jpg",
      "https://assets.codepen.io/7558/horror-04.jpg",
      "https://assets.codepen.io/7558/horror-05.jpg"
    ];

    // Slide data for text transitions
    const slideData = [
      {
        title: "Awakening Abyss",
        description: "Eldritch Emergence",
        number: "∅1",
        paragraphLines: [
          "Archived VHS documentary footage captures the moment",
          "an ancient cosmic entity ruptures frozen silence."
        ]
      },
      {
        title: "Fractured Signal",
        description: "Glitch Documentary",
        number: "∅2",
        paragraphLines: [
          "The broadcast distorts as forbidden knowledge leaks",
          "through corrupted frames and spectral interference."
        ]
      },
      {
        title: "Echoes of the Deep",
        description: "Haunted Vision",
        number: "∅3",
        paragraphLines: [
          "Submerged memories resurface in spectral echoes,",
          "reminding viewers that the abyss remembers."
        ]
      },
      {
        title: "Glitching Sanctum",
        description: "Digital Cultifacts",
        number: "∅4",
        paragraphLines: [
          "A sacred data temple collapses into noise,",
          "its ritual code leaking forbidden patterns."
        ]
      },
      {
        title: "Frozen Leviathan",
        description: "Apocalyptic Witness",
        number: "∅5",
        paragraphLines: [
          "The last frame holds the frozen titan—half-buried,",
          "its silence a prophecy of an unraveling world."
        ]
      }
    ];

    // State management
    let currentImageIndex = 0;
    let isTransitioning = false;
    let lastScrollTime = 0;
    const scrollDelay = 1200;

    // Load images first
    const imagePromises = imageCollection.map((src, index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          console.log(`Image ${index + 1} loaded: ${src}`);
          resolve(img);
        };
        img.onerror = () => {
          console.warn(`Failed to load image ${index + 1}`);
          resolve(null);
        };
        img.src = src;
      });
    });

    Promise.all(imagePromises).then((images) => {
      console.log('All images loaded, initializing slider');
      
      // Set initial image
      updateSliderImage(0);
      
      // Show slider with fade in
      gsap.to(slider, {
        opacity: 1,
        duration: 1.5,
        ease: 'easeIn'
      });

      // Setup event listeners
      setupScrollHandling();
      setupTouchHandling();
      setupKeyboardShortcuts();

      console.log('Landing page fully initialized');
    });

    function updateSliderImage(index) {
      const featured = slider.querySelector('[data-featured-image]');
      if (!featured) return;

      const wrapper = featured.querySelector('[data-featured-wrapper]');
      if (wrapper) {
        const img = wrapper.querySelector('img');
        if (img) {
          img.src = imageCollection[index % imageCollection.length];
        }
      }
    }

    function updateSlideText(index) {
      const data = slideData[index % slideData.length];
      
      // Update number
      const numberSpan = slider.querySelector('[data-slide-number] span');
      if (numberSpan) {
        gsap.to(numberSpan, {
          duration: 0.5,
          text: data.number,
          ease: 'power1.inOut'
        });
      }

      // Update title
      const titleH1 = slider.querySelector('[data-slide-title] h1');
      if (titleH1) {
        gsap.to(titleH1, {
          duration: 0.7,
          text: data.title,
          ease: 'power1.inOut'
        });
      }

      // Update description
      const descP = slider.querySelector('[data-slide-description] p');
      if (descP) {
        gsap.to(descP, {
          duration: 0.6,
          text: data.description,
          ease: 'power1.inOut'
        });
      }

      // Update paragraph lines
      const line1 = slider.querySelector('[data-paragraph-line-1] span');
      const line2 = slider.querySelector('[data-paragraph-line-2] span');

      if (line1) {
        gsap.to(line1, {
          duration: 0.8,
          text: data.paragraphLines[0],
          ease: 'power1.inOut'
        });
      }

      if (line2) {
        gsap.to(line2, {
          duration: 0.8,
          text: data.paragraphLines[1],
          ease: 'power1.inOut',
          delay: 0.1
        });
      }
    }

    function handleSlideTransition(direction) {
      if (isTransitioning) return;

      const now = Date.now();
      if (now - lastScrollTime < scrollDelay) return;

      lastScrollTime = now;
      isTransitioning = true;

      // Update index
      if (direction === 'down') {
        currentImageIndex = (currentImageIndex + 1) % imageCollection.length;
      } else {
        currentImageIndex = (currentImageIndex - 1 + imageCollection.length) % imageCollection.length;
      }

      // Animate featured image
      const featured = slider.querySelector('[data-featured-image]');
      if (featured) {
        const wrapper = featured.querySelector('[data-featured-wrapper]');
        if (wrapper) {
          // Slide out animation
          gsap.to(wrapper, {
            opacity: 0,
            y: direction === 'down' ? 50 : -50,
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => {
              updateSliderImage(currentImageIndex);
              // Slide in animation
              gsap.from(wrapper, {
                opacity: 0,
                y: direction === 'down' ? -50 : 50,
                duration: 0.6,
                ease: 'power2.inOut'
              });
            }
          });
        }
      }

      // Animate text elements
      const slideNumber = slider.querySelector('[data-slide-number]');
      const slideTitle = slider.querySelector('[data-slide-title]');
      const slideDesc = slider.querySelector('[data-slide-description]');

      if (slideNumber) {
        gsap.to(slideNumber, {
          y: direction === 'down' ? -20 : 20,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => {
            updateSlideText(currentImageIndex);
            gsap.from(slideNumber, {
              y: direction === 'down' ? 20 : -20,
              opacity: 0,
              duration: 0.4,
              ease: 'power2.out'
            });
          }
        });
      }

      if (slideTitle) {
        gsap.to(slideTitle, {
          y: direction === 'down' ? -30 : 30,
          opacity: 0.5,
          duration: 0.5,
          ease: 'power2.in'
        });

        gsap.to(slideTitle, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          delay: 0.2
        });
      }

      if (slideDesc) {
        gsap.to(slideDesc, {
          y: direction === 'down' ? -20 : 20,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in'
        });

        gsap.to(slideDesc, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
          delay: 0.3
        });
      }

      // Re-enable transitions
      setTimeout(() => {
        isTransitioning = false;
      }, scrollDelay);
    }

    function setupScrollHandling() {
      window.addEventListener('wheel', (e) => {
        e.preventDefault();
        const direction = e.deltaY > 0 ? 'down' : 'up';
        handleSlideTransition(direction);
      }, { passive: false });
    }

    function setupTouchHandling() {
      let touchStartY = 0;

      window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      window.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (isTransitioning) return;

        const touchEndY = e.touches[0].clientY;
        const diff = touchStartY - touchEndY;

        if (Math.abs(diff) > 50) {
          const direction = diff > 0 ? 'down' : 'up';
          handleSlideTransition(direction);
          touchStartY = touchEndY;
        }
      }, { passive: false });
    }

    function setupKeyboardShortcuts() {
      window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === ' ') {
          handleSlideTransition('down');
        } else if (e.key === 'ArrowUp') {
          handleSlideTransition('up');
        }
      });
    }
  }
});

// Ensure page is visible
window.addEventListener('load', function() {
  const slider = document.querySelector('[data-image-slider-init]');
  if (slider) {
    const opacity = window.getComputedStyle(slider).opacity;
    if (opacity === '0' || opacity < 0.5) {
      slider.style.opacity = '1';
      slider.style.background = 'black';
    }
  }
});
