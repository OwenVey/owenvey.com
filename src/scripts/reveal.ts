// Rise-in for .reveal elements. Whatever is on screen at load continues the intro's stagger;
// everything else rises as it scrolls into view. The hidden starting state only applies while
// <html> has the "reveal-on" class (set inline in <head>), so content never stays hidden without JS.
const items = document.querySelectorAll<HTMLElement>(".reveal");
const INTRO_END = 520; // ms: roughly when the intro's last element has started rising
const STEP = 80;

let initial = true;
const observer = new IntersectionObserver(
	(entries) => {
		const visible = entries.filter((e) => e.isIntersecting);
		visible.forEach((e, i) => {
			const el = e.target as HTMLElement;
			el.style.setProperty("--reveal-delay", `${(initial ? INTRO_END : 0) + i * STEP}ms`);
			el.classList.add("in");
			// the experience timeline draws itself down alongside its first job
			const list = el.closest(".jobs");
			if (list instanceof HTMLElement && !list.classList.contains("in")) {
				list.style.setProperty("--reveal-delay", el.style.getPropertyValue("--reveal-delay"));
				list.classList.add("in");
			}
			observer.unobserve(el);
		});
		initial = false;
	},
	{ rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
);

items.forEach((el) => observer.observe(el));
