/**
 * Substack Feed Keyboard Navigator
 * J = next post   K = previous post   L = like/heart current post
 */
(function () {
  'use strict';

  // Prevent double-injection (e.g. if bookmarklet is run on a page that also has the extension)
  if (window.__sskbNav) return;
  window.__sskbNav = true;

  let currentIndex = -1;

  // Inject the pulse animation once
  if (!document.getElementById('_sskbStyle')) {
    const s = document.createElement('style');
    s.id = '_sskbStyle';
    s.textContent =
      '@keyframes _sskbPulse{' +
        '0%  {box-shadow:0 0 0 3px rgba(255,103,25,.85);}' +
        '100%{box-shadow:0 0 0 10px rgba(255,103,25,0);}' +
      '}' +
      '._sskbActive{animation:_sskbPulse .75s ease-out forwards;}';
    document.head.appendChild(s);
  }

  // Use partial class-name match so the script survives Substack's hashed class renames
  const FEED_ITEM  = '[class*="feedItem-"]';
  const LIKE_BTN   = 'button[aria-label="Like"]';

  function getItems() {
    return Array.from(document.querySelectorAll(FEED_ITEM));
  }

  /**
   * Returns the index of the first feed item whose top edge is at or below
   * the current scroll position (i.e. visible or coming up next).
   */
  function firstVisibleIndex(list) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].getBoundingClientRect().top >= -10) return i;
    }
    return list.length - 1;
  }

  function scrollToItem(el) {
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  function highlightItem(el) {
    // Removing the class before re-adding forces the animation to restart
    el.classList.remove('_sskbActive');
    void el.offsetWidth; // reflow
    el.classList.add('_sskbActive');
    setTimeout(() => el.classList.remove('_sskbActive'), 750);
  }

  function showToast(msg) {
    const prev = document.getElementById('_sskbToast');
    if (prev) prev.remove();

    const t = document.createElement('div');
    t.id = '_sskbToast';
    t.style.cssText = [
      'position:fixed',
      'bottom:20px',
      'right:20px',
      'background:rgba(0,0,0,.85)',
      'color:#fff',
      'padding:8px 14px',
      'border-radius:8px',
      'font:13px/1.5 system-ui,sans-serif',
      'z-index:2147483647',
      'pointer-events:none',
      'opacity:1',
      'transition:opacity .4s',
    ].join(';');
    t.textContent = msg;
    document.body.appendChild(t);

    // Fade out after 2 s, remove after 2.4 s
    setTimeout(() => { t.style.opacity = '0'; }, 2000);
    setTimeout(() => { t.remove(); }, 2400);
  }

  document.addEventListener('keydown', function (e) {
    // Don't intercept keystrokes while typing
    const tag = e.target.tagName;
    if (
      tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ||
      e.target.isContentEditable
    ) return;

    // Don't intercept browser/OS shortcuts
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();
    if (key !== 'j' && key !== 'k' && key !== 'l') return;

    const list = getItems();
    if (!list.length) return;

    e.preventDefault();

    if (key === 'j') {
      // On first press, anchor to the topmost visible post then advance one
      if (currentIndex === -1) currentIndex = firstVisibleIndex(list) - 1;
      currentIndex = Math.min(currentIndex + 1, list.length - 1);
      scrollToItem(list[currentIndex]);
      highlightItem(list[currentIndex]);
      showToast(`↓  Post ${currentIndex + 1} / ${list.length}`);

    } else if (key === 'k') {
      // On first press, anchor to the topmost visible post then go back one
      if (currentIndex === -1) currentIndex = firstVisibleIndex(list) + 1;
      currentIndex = Math.max(currentIndex - 1, 0);
      scrollToItem(list[currentIndex]);
      highlightItem(list[currentIndex]);
      showToast(`↑  Post ${currentIndex + 1} / ${list.length}`);

    } else {
      // L — like the current post
      if (currentIndex === -1) currentIndex = firstVisibleIndex(list);
      const btn = list[currentIndex].querySelector(LIKE_BTN);
      if (btn) {
        btn.click();
        showToast('❤️  Liked!');
      } else {
        showToast('Like button not found in current post');
      }
    }
  });

  // Announce activation
  showToast('Substack Nav  ·  J ↓  K ↑  L ❤');
})();
