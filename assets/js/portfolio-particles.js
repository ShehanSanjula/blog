/* ==========================================================================
   Portfolio-Unified Interactive Hero Particles & Scroll-to-Top
   Lightweight zero-dependency canvas animation matching shehansanjula.github.io
   ========================================================================== */
(function () {
  'use strict';

  function initParticles() {
    var canvas = document.getElementById('blog-particles');
    if (!canvas || !canvas.getContext) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ctx = canvas.getContext('2d');
    var parent = canvas.parentElement;
    var particles = [];
    var mouse = { x: null, y: null, radius: 130 };
    var width = 0;
    var height = 0;
    var rafId = null;
    var isVisible = true;

    function resize() {
      var rect = parent.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var targetCount = width < 768 ? 28 : 52;
      particles = [];
      for (var i = 0; i < targetCount; i++) {
        var isAccent = i % 5 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          r: Math.random() * 2.4 + 1.4,
          color: isAccent ? 'rgba(30, 187, 163, 0.7)' : 'rgba(180, 190, 190, 0.5)'
        });
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      var linkDist = width < 768 ? 110 : 145;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx = -p.vx;
          if (p.y < 0 || p.y > height) p.vy = -p.vy;

          if (mouse.x !== null && mouse.y !== null) {
            var dxm = p.x - mouse.x;
            var dym = p.y - mouse.y;
            var dm = Math.sqrt(dxm * dxm + dym * dym);
            if (dm > 0 && dm < mouse.radius) {
              var force = (mouse.radius - dm) / mouse.radius;
              p.x += (dxm / dm) * force * 2.2;
              p.y += (dym / dm) * force * 2.2;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            var alpha = (1 - dist / linkDist) * 0.32;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(160, 185, 182, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!reduceMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function start() {
      if (rafId) window.cancelAnimationFrame(rafId);
      drawFrame();
    }

    parent.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    parent.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('resize', function () {
      resize();
      if (reduceMotion) drawFrame();
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        isVisible = entries[0] && entries[0].isIntersecting;
        if (isVisible && !reduceMotion) {
          start();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
      observer.observe(parent);
    }

    resize();
    start();
  }

  function initScrollTop() {
    var btn = document.getElementById('p-scroll-top');
    var header = document.querySelector('.m-header');

    function toggle() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (btn) {
        if (y > 360) {
          btn.classList.add('is-visible');
        } else {
          btn.classList.remove('is-visible');
        }
      }
      if (header) {
        if (y > 60) {
          header.classList.add('p-header-scrolled');
        } else {
          header.classList.remove('p-header-scrolled');
        }
      }
    }

    if (btn) {
      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initParticles();
      initScrollTop();
    });
  } else {
    initParticles();
    initScrollTop();
  }
})();
