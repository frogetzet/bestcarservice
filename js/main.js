(() => {
  'use strict';

  /* 1. Accessible Service Direction Switcher (progressive enhancement, zero cookies) */
  const tabList = document.querySelector('.service-tabs');
  if (tabList) {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls'))).filter(Boolean);

    const activateTab = (targetTab, shouldFocus) => {
      tabs.forEach((tab, idx) => {
        const isCurrent = tab === targetTab;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        tab.setAttribute('tabindex', isCurrent ? '0' : '-1');
        if (panels[idx]) {
          panels[idx].classList.toggle('is-active', isCurrent);
        }
      });
      if (shouldFocus) {
        targetTab.focus({ preventScroll: true });
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (event) => {
        let nextIdx = null;
        if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIdx = 0;
        else if (event.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          event.preventDefault();
          activateTab(tabs[nextIdx], true);
        }
      });
    });
  }

  /* 2. Native Dialog Photo Lightbox */
  const dialog = document.getElementById('photo-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogCaption = document.getElementById('lightbox-caption');
  const closeBtn = dialog ? dialog.querySelector('[data-lightbox-close]') : null;

  if (dialog && dialogImg && dialogCaption && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const caption = trigger.getAttribute('data-lightbox-caption') || '';
        const img = trigger.querySelector('img');
        dialogImg.src = src;
        dialogImg.alt = img ? img.alt : caption;
        dialogCaption.textContent = caption;
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  /* 3. Copy Navigator Coordinates (silent inline confirmation, zero toast) */
  const copyBtn = document.getElementById('copy-coords');
  if (copyBtn) {
    const defaultLabel = copyBtn.textContent;
    let resetTimer = null;

    const showCopied = () => {
      copyBtn.textContent = 'Координаты скопированы';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = defaultLabel;
      }, 2400);
    };

    copyBtn.addEventListener('click', () => {
      const coords = copyBtn.getAttribute('data-coords') || '59.731551, 30.060973';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coords).then(showCopied).catch(() => {
          copyBtn.textContent = coords;
        });
      } else {
        const temp = document.createElement('textarea');
        temp.value = coords;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          showCopied();
        } catch (err) {
          copyBtn.textContent = coords;
        }
        document.body.removeChild(temp);
      }
    });
  }

  /* 4. One Subtle Scroll Reveal (visible without JS, instant under reduced motion) */
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (revealNodes.length) {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      revealNodes.forEach((el) => el.classList.add('is-in'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px' }
      );
      revealNodes.forEach((el) => revealObserver.observe(el));
    }
  }

  /* 5. Active Section Highlighting on Mobile Quick-Jump Strip */
  const jumpLinks = Array.from(document.querySelectorAll('[data-jump]'));
  if (jumpLinks.length && typeof IntersectionObserver !== 'undefined') {
    const mapById = new Map();
    jumpLinks.forEach((link) => mapById.set(link.getAttribute('data-jump'), link));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            jumpLinks.forEach((l) => l.classList.remove('is-current'));
            const active = mapById.get(id);
            if (active) active.classList.add('is-current');
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px' }
    );

    ['services', 'workshop', 'prices', 'reviews', 'contacts'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });
  }
})();
