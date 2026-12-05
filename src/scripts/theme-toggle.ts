// Light/dark toggle. With nothing saved, the system setting wins; a click saves the choice.
// Where the browser supports view transitions, the new theme spreads out in a circle from the button.
// The browser UI color (theme-color) follows the page, including a theme pinned against the system's.
const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

if (btn) {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const current = () => root.dataset.theme ?? (media.matches ? 'dark' : 'light');
  const themeColors = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');

  const sync = () => {
    btn.setAttribute('aria-label', `Switch to ${current() === 'dark' ? 'light' : 'dark'} theme`);
    btn.dataset.current = current();
    // Both tags (light and dark media) get the page's actual background, so a pinned theme wins.
    const bg = getComputedStyle(document.body).backgroundColor;
    themeColors.forEach((meta) => (meta.content = bg));
  };

  const apply = (next: string) => {
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    sync();
  };

  sync();
  btn.hidden = false;
  media.addEventListener('change', sync);

  btn.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';

    if (!document.startViewTransition || reducedMotion.matches) {
      apply(next);
      return;
    }

    // Grow a circle from the button's center until it covers the farthest corner of the screen.
    const { left, top, width, height } = btn.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => apply(next));
    transition.ready.then(
      () => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 550,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      },
      () => {
        // The browser skipped the transition. The update callback still applies the theme.
      },
    );
  });
}
