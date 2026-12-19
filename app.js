(() => {
  'use strict';

  const announcer = document.getElementById('live-announcer');
  const announce = (msg) => {
    if (!announcer) return;
    announcer.textContent = '';
    requestAnimationFrame(() => {
      announcer.textContent = msg;
    });
  };

  // 1. Dynamic copyright year guard
  const yearEl = document.getElementById('year');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, currentYear));
  }

  // 2. Shipped Systems category filter
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const tierGroups = Array.from(document.querySelectorAll('.tier-group'));

  const applyFilter = (category) => {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    tierGroups.forEach((group) => {
      const matches = category === 'all' || group.dataset.group === category;
      group.classList.toggle('is-hidden', !matches);
    });

    const labelMap = {
      all: 'Showing all 6 shipped systems',
      browser: 'Showing 4 live browser-local apps',
      workbench: 'Showing 2 local-first finance and analytics workbenches'
    };
    announce(labelMap[category] || 'Updated project filter');
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // 3. One-click copy email with clean fallback
  const copyButtons = Array.from(document.querySelectorAll('.copy-email-btn'));

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } finally {
      document.body.removeChild(helper);
    }
    return ok;
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      const label = btn.querySelector('.copy-label');
      if (!email || !label) return;

      try {
        await copyText(email);
        const original = label.textContent;
        label.textContent = 'Copied \u2713';
        announce('Email address copied to clipboard');
        window.setTimeout(() => {
          label.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // 4. Deterministic active-nav scrollspy (handles tall sections & footer contact)
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[data-nav]'));
  const observedSections = navLinks
    .map((link) => document.getElementById(link.dataset.nav || ''))
    .filter(Boolean);
  const masthead = document.querySelector('.masthead');

  const setActiveNav = (activeId) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-current', link.dataset.nav === activeId);
    });
  };

  if (observedSections.length > 0) {
    let ticking = false;

    const updateActiveNav = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const isSticky = masthead && window.getComputedStyle(masthead).position === 'sticky';
      const headerH = isSticky ? masthead.getBoundingClientRect().height : 0;
      const readingLine = headerH + 120;

      if (scrollY + viewportH >= docH - 24) {
        setActiveNav(observedSections[observedSections.length - 1].id);
        return;
      }

      const firstTop = observedSections[0].getBoundingClientRect().top;
      if (firstTop > readingLine) {
        setActiveNav('');
        return;
      }

      let currentId = observedSections[0].id;
      for (const sec of observedSections) {
        if (sec.getBoundingClientRect().top <= readingLine) {
          currentId = sec.id;
        }
      }
      setActiveNav(currentId);
    };

    const scheduleUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    };

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setActiveNav(link.dataset.nav || '');
      });
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate);
    updateActiveNav();
  }
})();
