import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useSceneMotion(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    let lenis: Lenis | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);
    const init = (reduced: boolean) => {
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });
      timeline.to('.sky-noon', { opacity: 1, duration: .28 }, .03)
        .to('.sky-dusk', { opacity: 1, duration: .3 }, .38)
        .to('.sky-night', { opacity: 1, duration: .37 }, .63)
        .to('.star-field, .skyline-night, .window-lights, .night-scrim, .platform-lights, .train-lights, .headlight', { opacity: 1, duration: .32 }, .68)
        .to('.clock-sun', { opacity: 0, duration: .25 }, .63)
        .to('.clock-moon', { opacity: 1, duration: .25 }, .7)
        .call(() => root.current?.classList.toggle('night-mode', (timeline.scrollTrigger?.direction ?? 1) > 0), [], .794);
      for (let segment = 0; segment < 20; segment++) timeline.to('.progress-fill', { scaleX: (segment + 1) / 20, duration: .05 }, segment * .05);
      if (!reduced) {
        gsap.set('.light-group', { opacity: 0 });
        timeline.to('.clouds-back', { opacity: 0, xPercent: mobile ? 2 : 4, duration: .52 }, .45)
          .to('.clouds-front', { opacity: 0, xPercent: mobile ? -2 : -5, duration: .48 }, .49)
          .to('.light-shafts, .birds-layer', { opacity: 0, duration: .35 }, .62)
          .to('.far-hills', { xPercent: mobile ? -1 : -2, duration: 1 }, 0)
          .to('.near-hills', { xPercent: mobile ? 2 : 4, duration: 1 }, 0)
          .to('.train-layer', { x: () => window.innerWidth * (mobile ? .015 : .1), duration: 1 }, 0)
          .to('.sun-orbit', { x: () => -window.innerWidth * .09, y: () => -window.innerHeight * .06, duration: .3 }, 0)
          .to('.sun-orbit', { x: () => -window.innerWidth * .22, y: () => window.innerHeight * .6, duration: .65 }, .3)
          .to('.sun-orbit', { opacity: 0, duration: .2 }, .73)
          .fromTo('.moon-orbit', { y: () => window.innerHeight * .35, opacity: 0 }, { y: 0, opacity: 1, duration: .38 }, .62)
          .to('.light-group', { opacity: 1, duration: .07, stagger: { each: .017, from: 'random' } }, .73);
        const intro = gsap.timeline();
        intro.from('.scene', { opacity: 0, duration: .65, ease: 'power3.out' }, 0)
          .from('.hero-letter', { yPercent: 110, duration: .72, stagger: .032, ease: 'expo.out' }, .22)
          .from('.hero-fade', { y: 14, opacity: 0, duration: .55, stagger: .08, ease: 'power3.out' }, .68)
          .from('.hero-info, .header', { y: -10, opacity: 0, duration: .65, stagger: .08, ease: 'power3.out' }, .8)
          .from('.train-layer', { x: () => -window.innerWidth * .85, duration: 1.75, ease: 'expo.out', overwrite: 'auto' }, .08);
        gsap.to('.sun-glow', { scale: 1.07, duration: 3, repeat: -1, yoyo: true, ease: 'power3.out' });
        gsap.to('.birds-layer img', { xPercent: 14, duration: 20, repeat: -1, yoyo: true, ease: 'power3.out' });
        gsap.to('.person', { rotation: index => index % 2 ? 2 : -2, duration: 2.8, stagger: .24, repeat: -1, yoyo: true, ease: 'power3.out' });
        gsap.utils.toArray<HTMLElement>('.light-glow, .star-group').forEach(light => gsap.to(light, { opacity: .45, duration: gsap.utils.random(1.8, 3.5), delay: gsap.utils.random(0, 1.5), repeat: -1, yoyo: true, ease: 'power3.out' }));
        gsap.timeline({ repeat: -1, repeatDelay: 8 }).set('.shooting-star', { x: 0, y: 0, opacity: 0 }).to('.shooting-star', { opacity: 1, x: -85, y: 48, duration: .3, ease: 'power3.out' }).to('.shooting-star', { opacity: 0, x: -190, y: 105, duration: .55, ease: 'power3.out' });
        gsap.to('.marquee-track', { xPercent: -50, duration: 22, repeat: -1, ease: 'power3.out' });
        gsap.to('.scroll-link span', { y: 5, duration: .9, repeat: -1, yoyo: true, ease: 'power3.out' });
        gsap.timeline({ scrollTrigger: { trigger: '#work', start: 'top 76%', once: true } }).from('.work-line', { yPercent: 110, duration: .85, stagger: .13, ease: 'expo.out' }).from('.project-row', { y: 24, opacity: 0, duration: .7, stagger: .08, ease: 'expo.out' }, '-=.35');
        gsap.utils.toArray<HTMLElement>('.section-heading-reveal').forEach(heading => gsap.from(heading.querySelectorAll('.section-line'), { yPercent: 110, duration: .8, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: heading, start: 'top 88%', once: true } }));
        gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => gsap.from(element, { y: 22, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } }));
        lenis = new Lenis({ lerp: .09, anchors: true }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(tick);
      } else {
        timeline.to('.sun-orbit, .light-shafts', { opacity: 0, duration: .3 }, .65).to('.moon-orbit', { opacity: 1, duration: .3 }, .7);
      }
      let lastQuarter = -1;
      timeline.eventCallback('onUpdate', () => {
        const quarter = Math.round(timeline.progress() * 64);
        if (quarter === lastQuarter) return;
        lastQuarter = quarter;
        const totalMinutes = 360 + quarter * 15;
        const hour = Math.floor(totalMinutes / 60);
        const label = `${hour % 12 || 12}:${String(totalMinutes % 60).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
        const output = root.current?.querySelector('.scene-time-value');
        if (output) output.textContent = label;
      });

      const cleanup: Array<() => void> = [];
      if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches && root.current) {
        const container = root.current;
        const dot = container.querySelector<HTMLElement>('.cursor-dot');
        const ring = container.querySelector<HTMLElement>('.cursor-ring');
        const far = container.querySelector<HTMLElement>('.parallax-far');
        const city = container.querySelector<HTMLElement>('.parallax-city');
        const clouds = container.querySelector<HTMLElement>('.parallax-clouds');
        if (dot && ring && far && city && clouds) {
          container.classList.add('cursor-enabled');
          const dx = gsap.quickTo(dot, 'x', { duration: .12, ease: 'power3.out' });
          const dy = gsap.quickTo(dot, 'y', { duration: .12, ease: 'power3.out' });
          const rx = gsap.quickTo(ring, 'x', { duration: .35, ease: 'power3.out' });
          const ry = gsap.quickTo(ring, 'y', { duration: .35, ease: 'power3.out' });
          const fx = gsap.quickTo(far, 'x', { duration: .8, ease: 'power3.out' });
          const fy = gsap.quickTo(far, 'y', { duration: .8, ease: 'power3.out' });
          const cx = gsap.quickTo(city, 'x', { duration: .8, ease: 'power3.out' });
          const cy = gsap.quickTo(city, 'y', { duration: .8, ease: 'power3.out' });
          const cloudX = gsap.quickTo(clouds, 'x', { duration: 1, ease: 'power3.out' });
          const pointerMove = (event: PointerEvent) => { if (event.pointerType !== 'mouse') return; container.classList.add('cursor-visible'); dx(event.clientX); dy(event.clientY); rx(event.clientX); ry(event.clientY); const x = event.clientX / window.innerWidth - .5; const y = event.clientY / window.innerHeight - .5; fx(x * 6); fy(y * 3); cx(x * 13); cy(y * 6); cloudX(x * 18); };
          const pointerOver = (event: PointerEvent) => { const target = event.target instanceof Element ? event.target : null; container.classList.toggle('cursor-link', !!target?.closest('a, button')); container.classList.toggle('cursor-project', !!target?.closest('.desktop-row')); };
          const pointerLeave = () => container.classList.remove('cursor-visible');
          window.addEventListener('pointermove', pointerMove, { passive: true }); window.addEventListener('pointerover', pointerOver, { passive: true }); document.documentElement.addEventListener('pointerleave', pointerLeave);
          cleanup.push(() => { window.removeEventListener('pointermove', pointerMove); window.removeEventListener('pointerover', pointerOver); document.documentElement.removeEventListener('pointerleave', pointerLeave); container.classList.remove('cursor-enabled', 'cursor-visible', 'cursor-link', 'cursor-project'); gsap.killTweensOf([dot, ring, far, city, clouds]); });
        }
        container.querySelectorAll<HTMLElement>('.magnetic, .desktop-row').forEach(item => {
          const target = item.classList.contains('desktop-row') ? item.querySelector<HTMLElement>('.project-arrow') : item;
          if (!target) return;
          const move = (event: PointerEvent) => { const bounds = target.getBoundingClientRect(); const x = gsap.utils.clamp(-7, 7, (event.clientX - bounds.left - bounds.width / 2) * .04); const y = gsap.utils.clamp(-7, 7, (event.clientY - bounds.top - bounds.height / 2) * .04); gsap.to(target, { x, y, duration: .4, ease: 'power3.out', overwrite: 'auto' }); };
          const leave = () => gsap.to(target, { x: 0, y: 0, duration: .5, ease: 'power3.out', overwrite: 'auto' });
          item.addEventListener('pointermove', move); item.addEventListener('pointerleave', leave);
          cleanup.push(() => { item.removeEventListener('pointermove', move); item.removeEventListener('pointerleave', leave); gsap.killTweensOf(target); });
        });
      }
      return () => { cleanup.forEach(fn => fn()); gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined; };
    };
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => init(false));
      media.add('(prefers-reduced-motion: reduce)', () => init(true));
    }, root);
    return () => { media.revert(); context.revert(); gsap.ticker.remove(tick); lenis?.destroy(); };
  }, [root]);
}
