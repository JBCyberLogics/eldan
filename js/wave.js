/**
 * Wave Canvas Engine
 * Mounts an animated purple wave natively inside any element with the .wave-container class.
 * Uses IntersectionObserver to pause rendering when the section is off-screen!
 */
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // Dynamically find all sections containing glass cards and convert them to wave containers
    const cardSelectors = ['.stat-card', '.service-card', '.project-card', '.news-card', '.team-card', '.office-card', '.vm-card', '.diff-card', '.service-detail-card'];
    const cards = document.querySelectorAll(cardSelectors.join(', '));
    cards.forEach(card => {
      const section = card.closest('section');
      if (section && !section.classList.contains('wave-container')) {
        section.classList.add('wave-container');
      }
    });

    const containers = document.querySelectorAll('.wave-container');
    if (!containers || containers.length === 0) return;

    // We will track active animations to avoid rendering off-screen
    const activeCanvases = new Set();
    const renderData = new Map();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.dataset.waveId;
        if (entry.isIntersecting) {
          activeCanvases.add(id);
        } else {
          activeCanvases.delete(id);
        }
      });
    }, { rootMargin: '50px' });

    containers.forEach((container, idx) => {
      const waveId = 'wave_' + idx;
      container.dataset.waveId = waveId;
      container.style.position = 'relative'; 
      container.style.overflow = 'hidden';

      // Insert canvas at the deepest background layer
      const canvas = document.createElement('canvas');
      canvas.className = 'wave-bg-layer';
      canvas.style.position = 'absolute';
      canvas.style.inset = '0';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.zIndex = '0';
      canvas.style.pointerEvents = 'none';

      // Make sure inside content is above the canvas
      Array.from(container.children).forEach(child => {
        if (child.tagName !== 'CANVAS' && window.getComputedStyle(child).position === 'static') {
          child.style.position = 'relative';
        }
        child.style.zIndex = '1';
      });

      container.insertBefore(canvas, container.firstChild);

      const ctx = canvas.getContext('2d');
      const waveData = Array.from({ length: 8 }).map(() => ({
        value: Math.random() * 0.5 + 0.1,
        targetValue: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.02 + 0.01
      }));

      const state = {
        ctx,
        canvas,
        container,
        time: 0,
        waveData
      };

      function resize() {
        // Size to match CSS pixels
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
      
      window.addEventListener('resize', resize);
      resize(); // Initial sizing

      renderData.set(waveId, state);
      observer.observe(container);
    });

    // The Global Rendering loop
    function renderLoop() {
      // For each active canvas on-screen
      activeCanvases.forEach(id => {
        const state = renderData.get(id);
        if (!state) return;
        
        state.time += 0.02;
        const { ctx, canvas, time, waveData } = state;
        const w = canvas.width;
        const h = canvas.height;

        // update data
        waveData.forEach(data => {
          if (Math.random() < 0.01) data.targetValue = Math.random() * 0.7 + 0.1;
          data.value += (data.targetValue - data.value) * data.speed;
        });

        // draw
        ctx.fillStyle = '#0f1322'; // Dark Navy to match Eldan deep-navy (a bit more neutral)
        ctx.fillRect(0, 0, w, h);

        waveData.forEach((data, i) => {
          const freq = data.value * 7;
          ctx.beginPath();
          for (let x = 0; x < w; x+=4) { // x+=4 for performance, visually identical
            const nx = (x / w) * 2 - 1;
            const px = nx + i * 0.04 + freq * 0.03;
            const py = Math.sin(px * 10 + time) * Math.cos(px * 2) * freq * 0.1 * ((i + 1) / 8);
            const y = (py + 1) * h / 2;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const intensity = Math.min(1, freq * 0.3);
          const r = 79 + intensity * 100;
          const g = 70 + intensity * 130;
          const b = 229;
          
          ctx.lineWidth = 1 + i * 0.3;
          ctx.strokeStyle = `rgba(${r},${g},${b},0.6)`;
          ctx.shadowColor = `rgba(${r},${g},${b},0.5)`;
          ctx.shadowBlur = 5;
          ctx.stroke();
          ctx.shadowBlur = 0; 
        });
      });

      requestAnimationFrame(renderLoop);
    }

    // Start painting
    requestAnimationFrame(renderLoop);
  });
})();
