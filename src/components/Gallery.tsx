import { useLayoutEffect, useRef } from 'react';
import { content } from '../data/content';
import './Gallery.css';

const slides = content.projects;

export function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = track.current!;
    const cards = Array.from(el.querySelectorAll('figure'));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const {top, height} = el.getBoundingClientRect();
      const range = height - el.firstElementChild!.clientHeight;
      if (range <= 0 || top > innerHeight || top < -height) return;
      const step = Math.min(1, Math.max(0, -top / range)) * (cards.length - 1);
      const t = step % 1;
      const position = Math.floor(step) + t*t*(3-2*t);
      const width = cards[0].offsetWidth;
      cards.forEach((card,i) => {
        const d = i - position;
        const a = Math.abs(d);
        const tilt = Math.min(1,a);
        card.style.visibility = a >= 2 ? "hidden" : "visible";
        card.querySelector("a")!.tabIndex = i === Math.round(position) ? 0 : -1;
        card.style.opacity = String(Math.max(0,1-.4*tilt- Math.max(0,a-1)*.6));
        card.style.transform = 'translate3d('+ (d*84) +'%,0,'+ (-width*.42*a) +'px) rotateY('+ (-Math.sign(d)*tilt*49) +'deg)';
      });
      el.style.setProperty('--slide', String(position / (cards.length - 1)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive:true });
    window.addEventListener('resize', schedule);
    paint();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return <div className="gallery-track" ref={track}>
    <div className="gallery-stage">
      <div className="gallery-deck">
        {slides.map((p,i) => <figure key={p.name}>
          <a href={p.url} target="_blank" rel="noopener noreferrer"><img src={import.meta.env.BASE_URL + p.preview.image.slice(1)} alt="" decoding="async"/>
          <span className="gallery-caption"><span>0{i+1}</span>{p.name}<span aria-hidden="true"> &#8599;</span><span className="sr-only">{content.labels.linkSuffix}</span></span></a>
        </figure>)}
      </div>
      <div className="gallery-rail">{slides.map(p => <i key={p.name}/>)}</div>
    </div>
  </div>;
}
