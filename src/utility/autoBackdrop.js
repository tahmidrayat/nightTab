/* Measure the union of rendered bookmark tiles and expose tight backdrop dimensions.
   The backdrop paints on .bookmark-area::before so the layout container keeps its full
   width (no wrap feedback loop) while the visible panel auto-fits the bookmark count. */

let frame = null;
let observer = null;
let lastW = -1;
let lastH = -1;

const measure = () => {
  frame = null;
  const area = document.querySelector('.bookmark-area');
  if (!area) return;
  const tiles = area.querySelectorAll('.group-body > .bookmark');
  if (tiles.length === 0) {
    if (lastW !== -1 || lastH !== -1) {
      area.style.removeProperty('--auto-backdrop-w');
      area.style.removeProperty('--auto-backdrop-h');
      lastW = lastH = -1;
    }
    return;
  }
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  tiles.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    minX = Math.min(minX, r.left);
    minY = Math.min(minY, r.top);
    maxX = Math.max(maxX, r.right);
    maxY = Math.max(maxY, r.bottom);
  });
  if (minX === Infinity) return;
  const cs = getComputedStyle(area);
  const w = Math.min(
    Math.ceil((maxX - minX) + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) + 12),
    area.clientWidth || Infinity
  );
  const h = Math.min(
    Math.ceil((maxY - minY) + (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) + 12),
    area.clientHeight || Infinity
  );
  if (w === lastW && h === lastH) return;
  lastW = w;
  lastH = h;
  area.style.setProperty('--auto-backdrop-w', w + 'px');
  area.style.setProperty('--auto-backdrop-h', h + 'px');
};

export const autoBackdrop = {
  update: () => {
    if (frame) return;
    frame = requestAnimationFrame(measure);
  },
  init: () => {
    window.addEventListener('resize', autoBackdrop.update, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(autoBackdrop.update);
      const group = document.querySelector('.bookmark-group');
      if (group) observer.observe(group);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(autoBackdrop.update);
    }
    autoBackdrop.update();
  },
};
