const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    document.querySelectorAll('img').forEach((img) => {
      if (!img.closest('#hero') && !img.hasAttribute('loading')) img.loading = 'lazy';
      if (!img.hasAttribute('decoding')) img.decoding = 'async';
    });

    // VAULT TRIGGER
    document.querySelectorAll('.vault-trigger').forEach((vaultTrigger) => {
      vaultTrigger.setAttribute('role', 'link');
      vaultTrigger.setAttribute('tabindex', '0');
      vaultTrigger.setAttribute('aria-label', 'Open the hidden vault');

      const openVault = (event) => {
        event.preventDefault();
        // Smooth transition to vault
        const body = document.body;
        body.style.transition = 'opacity 0.4s ease';
        body.style.opacity = '0';

        setTimeout(() => {
          window.location.href = 'hidden vault.html';
        }, 400);
      };

      vaultTrigger.addEventListener('click', openVault);
      vaultTrigger.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') openVault(event);
      });

      // Visual feedback on hover
      vaultTrigger.addEventListener('mouseenter', () => {
        const wrap = vaultTrigger.closest('.vault-trigger-wrap');
        if (wrap) {
          wrap.style.transform = 'scale(1.05)';
          wrap.style.filter = 'brightness(1.1)';
        }
      });

      vaultTrigger.addEventListener('mouseleave', () => {
        const wrap = vaultTrigger.closest('.vault-trigger-wrap');
        if (wrap) {
          wrap.style.transform = '';
          wrap.style.filter = '';
        }
      });
    });

    function finishLoading() {
      const loader = document.getElementById('loader');
      if (loader) setTimeout(() => loader.classList.add('done'), prefersReducedMotion ? 0 : 1200);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', finishLoading, { once: true });
    } else {
      finishLoading();
    }
    setTimeout(finishLoading, 2500);

    const nav = document.getElementById('mnav');
    const navToggle = document.querySelector('.nav-toggle');
    const navAs = document.querySelectorAll('nav ul li a');

    navToggle?.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navAs.forEach((link) => {
      link.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
        navToggle?.setAttribute('aria-expanded', 'false');
      });
    });

    document.querySelectorAll('.pcard[onclick], .feat-proj[onclick]').forEach((card) => {
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          card.click();
        }
      });
    });

    if (finePointer) {
      document.body.classList.add('custom-cursor-ready');
      const cd = document.getElementById('cd');
      const cr = document.getElementById('cr');
      let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;

      document.addEventListener('mousemove', (event) => {
        mx = event.clientX;
        my = event.clientY;
        if (cd) {
          cd.style.left = mx + 'px';
          cd.style.top = my + 'px';
        }
      });

      (function animateCursor() {
        rx += (mx - rx) * .1;
        ry += (my - ry) * .1;
        if (cr) {
          cr.style.left = rx + 'px';
          cr.style.top = ry + 'px';
        }
        requestAnimationFrame(animateCursor);
      })();

      document.querySelectorAll('a,button,.pcard,.feat-proj,.acard,.cert-card,.tag,.hstat,.edu-card,.extra-item,.experience-item,.study-card,.collab-panel,.contact-pill').forEach((el) => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
      });
    }

    const prog = document.getElementById('sprog');
    window.addEventListener('scroll', () => {
      const maxScroll = Math.max(document.body.scrollHeight - innerHeight, 1);
      if (prog) prog.style.width = (scrollY / maxScroll * 100) + '%';
    }, { passive: true });

    let lastY = 0, ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = scrollY;
          nav?.classList.toggle('scrolled', y > 20);
          nav?.classList.toggle('hidden', !document.body.classList.contains('nav-open') && y > lastY && y > 80);
          lastY = y;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    const heroBg = document.getElementById('hero-bg');
    window.addEventListener('scroll', () => {
      heroBg?.classList.toggle('scrolled', window.scrollY > 300);
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const ro = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in');
        });
      }, { threshold: .05, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.rv').forEach((el) => ro.observe(el));

      const secObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navAs.forEach((a) => a.classList.remove('active'));
            const active = document.querySelector('nav ul li a[href="#' + entry.target.id + '"]');
            if (active) active.classList.add('active');
          }
        });
      }, { threshold: .3 });
      ['about', 'methodology', 'projects', 'experience', 'case-studies', 'collaboration', 'achievements', 'certifications', 'contact'].forEach((id) => {
        const section = document.getElementById(id);
        if (section) secObs.observe(section);
      });

      const motionObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      }, { threshold: 0.4 });
      const mSection = document.getElementById('motion-reveal');
      if (mSection) motionObs.observe(mSection);
      // observe manifesto/editorial for entrance
      const manifesto = document.getElementById('manifesto');
      if (manifesto) motionObs.observe(manifesto);
      const editorial = document.getElementById('editorial');
      if (editorial) {
        motionObs.observe(editorial);
        // subtle parallax for the large white circle when pointer is fine
        if (finePointer && !prefersReducedMotion) {
          editorial.addEventListener('mousemove', (e) => {
            const rect = editorial.getBoundingClientRect();
            const cx = (e.clientX - rect.left) / rect.width - 0.5;
            const cy = (e.clientY - rect.top) / rect.height - 0.5;
            const g = editorial.querySelector('.editorial-graphic');
            if (g) g.style.transform = `translate3d(${cx * -6}px, ${cy * -6}px, 0) scale(1)`;
          });
          editorial.addEventListener('mouseleave', () => {
            const g = editorial.querySelector('.editorial-graphic');
            if (g) g.style.transform = '';
          });
        }
      }
    } else {
      document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      document.getElementById('motion-reveal')?.classList.add('in-view');
    }

    const roles = ['Security Researcher', 'AI Developer', 'Purple Teamer', 'Vulnerability Researcher', 'Cloud IAM Researcher', 'Reverse Engineer', 'MCP Developer'];
    let ri = 0, ci = 0, del = false;
    const tel = document.getElementById('typed');

    function type() {
      if (!tel) return;
      const word = roles[ri];
      if (!del) {
        tel.textContent = word.slice(0, ++ci);
        if (ci === word.length) {
          del = true;
          setTimeout(type, 1900);
          return;
        }
      } else {
        tel.textContent = word.slice(0, --ci);
        if (ci === 0) {
          del = false;
          ri = (ri + 1) % roles.length;
        }
      }
      setTimeout(type, del ? 48 : 90);
    }

    if (tel) {
      if (prefersReducedMotion) tel.textContent = roles[0];
      else setTimeout(type, 1200);
    }

    function addTilt(sel, xd, yd) {
      if (!finePointer || prefersReducedMotion) return;
      document.querySelectorAll(sel).forEach((card) => {
        card.addEventListener('mousemove', (event) => {
          const rect = card.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width - .5) * xd;
          const y = ((event.clientY - rect.top) / rect.height - .5) * -yd;
          card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
      });
    }
    addTilt('.pcard', 10, 8);
    addTilt('.cert-card', 8, 6);

    if (finePointer && !prefersReducedMotion) {
      document.addEventListener('mousemove', (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 40;
        const y = (event.clientY / window.innerHeight - 0.5) * 40;
        document.querySelectorAll('.lino-art').forEach((art) => {
          art.style.setProperty('--px', x + 'px');
          art.style.setProperty('--py', y + 'px');
        });
      });

      document.querySelectorAll('.cert-card').forEach((card) => {
        card.addEventListener('mousemove', (event) => {
          const rect = card.getBoundingClientRect();
          card.style.background = `radial-gradient(circle at ${event.clientX - rect.left}px ${event.clientY - rect.top}px, var(--gold-pale) 0%, var(--bg-base) 65%)`;
        });
        card.addEventListener('mouseleave', () => { card.style.background = ''; });
      });

      document.querySelectorAll('.feat-proj').forEach((project) => {
        const title = project.querySelector('.fp-title');
        if (!title) return;
        project.addEventListener('mousemove', (event) => {
          const rect = project.getBoundingClientRect();
          title.style.transform = `translate(${((event.clientX - rect.left) / rect.width - .5) * 8}px,${((event.clientY - rect.top) / rect.height - .5) * -5}px)`;
        });
        project.addEventListener('mouseleave', () => { title.style.transform = ''; });
      });
    }

    // Certificate lightbox handlers — thumbnails inside verified box
    (function(){
      const modal = document.getElementById('cert-modal');
      const backdrop = document.getElementById('cert-modal-backdrop');
      const closeBtn = document.getElementById('cert-modal-close');
      const img = document.getElementById('cert-modal-img');
      const openNew = document.getElementById('cert-modal-open-new');
      if (!modal) return;

      document.querySelectorAll('.cert-thumb').forEach((thumb)=>{
        thumb.addEventListener('click', (e)=>{
          e.preventDefault();
          const src = thumb.dataset.full || thumb.src;
          img.src = src;
          openNew.href = src;
          modal.setAttribute('aria-hidden','false');
          document.body.style.overflow = 'hidden';
        });
      });

      const close = ()=>{ modal.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; };
      closeBtn?.addEventListener('click', close);
      backdrop?.addEventListener('click', close);
      document.addEventListener('keydown', (ev)=>{ if (ev.key === 'Escape') close(); });
    })();