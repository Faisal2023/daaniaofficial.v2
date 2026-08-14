// Simple, working landing page script
document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('[data-image-slider-init]');
  
  if (!slider) {
    console.error('Slider element not found');
    return;
  }

  // Load and setup libraries
  Promise.all([
    import('https://esm.sh/three@r128').then(m => window.THREE = m.default || m),
    import('https://esm.sh/gsap@3.12.2').then(m => window.gsap = m.default || m),
    import('https://esm.sh/gsap@3.12.2/TextPlugin.js').then(m => {
      if (window.gsap) {
        window.gsap.registerPlugin(m.default || m);
      }
    })
  ]).then(() => {
    initializeLandingPage();
  }).catch(error => {
    console.error('Failed to load dependencies:', error);
    // Show fallback
    slider.style.opacity = '1';
    slider.style.background = 'black';
  });

  function initializeLandingPage() {
    const THREE = window.THREE;
    const gsap = window.gsap;

    try {
      // Canvas setup
      const canvas = slider.querySelector('[data-webgl-canvas]');
      if (!canvas) return;

      // Setup scene
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: false,
        alpha: false,
        failIfMajorPerformanceCaveat: false
      });

      // Handle window resize
      function onWindowResize() {
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }

      onWindowResize();
      window.addEventListener('resize', onWindowResize);

      // Basic shader for visual effect
      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        uniform float uTime;
        varying vec2 vUv;
        
        void main() {
          vec3 color = vec3(0.0);
          // Create subtle animated noise
          float noise = sin(vUv.x * 10.0 + uTime) * sin(vUv.y * 10.0 + uTime) * 0.1;
          color += vec3(noise);
          gl_FragColor = vec4(color, 1.0);
        }
      `;

      // Create shader material
      const uniforms = {
        uTime: { value: 0 }
      };

      const material = new THREE.ShaderMaterial({
        uniforms: uniforms,
        vertexShader: vertexShader,
        fragmentShader: fragmentShader
      });

      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Animation loop
      let startTime = Date.now();
      function animate() {
        requestAnimationFrame(animate);
        uniforms.uTime.value = (Date.now() - startTime) * 0.001;
        renderer.render(scene, camera);
      }
      animate();

      // Fade in the slider
      setTimeout(() => {
        gsap.to(slider, {
          opacity: 1,
          duration: 1.5,
          ease: 'easeIn'
        });
      }, 500);

      // Handle scroll interactions
      let lastScrollTime = 0;
      const scrollDelay = 1000;

      window.addEventListener('wheel', (e) => {
        e.preventDefault();
        const now = Date.now();
        if (now - lastScrollTime > scrollDelay) {
          lastScrollTime = now;
          handleSlideTransition(e.deltaY > 0 ? 'down' : 'up');
        }
      }, { passive: false });

      function handleSlideTransition(direction) {
        // Simple transition logic
        const slides = slider.querySelectorAll('[data-featured-wrapper]');
        if (slides.length > 0) {
          gsap.to(slides, {
            opacity: 0.5,
            duration: 0.5,
            yoyo: true,
            repeat: 1
          });
        }
      }

      console.log('Landing page initialized successfully');
    } catch (error) {
      console.error('Error initializing landing page:', error);
      slider.style.opacity = '1';
    }
  }
});

// Ensure slider is visible if something goes wrong
window.addEventListener('load', function() {
  const slider = document.querySelector('[data-image-slider-init]');
  if (slider && getComputedStyle(slider).opacity === '0') {
    slider.style.opacity = '1';
    slider.style.background = '#000';
  }
});
