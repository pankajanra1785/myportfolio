import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { content } from '../data/content';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

// Sample a trefoil curve and wrap a tube around its tangent.
function makeRings() {
  const point = (t: number) => {
    const r = 1.55 + .72 * Math.cos(3*t);
    return [r*Math.cos(2*t), r*Math.sin(2*t), .96*Math.sin(3*t)];
  };
  const tau = 2*Math.PI;
  return Array.from({length: 154}, (_,i) => {
    const t = tau*i/154;
    const p = point(t);
    const [x,y,z] = point(t+.001).map((v,k) => v-p[k]);
    const h = Math.hypot(x,y);
    const l = Math.hypot(h,z);
    return Array.from({length: 37}, (_,j) => {
      const a = tau*j/36;
      const u = .49*Math.cos(a), v = .49*Math.sin(a);
      return [p[0]-u*y/h-v*x*z/(h*l), p[1]+u*x/h-v*y*z/(h*l), p[2]+v*h/l];
    });
  });
}

function sculpture(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const rings = makeRings();
  return (progress: number) => {
    const size = Math.min(1080, Math.round(canvas.clientWidth * devicePixelRatio));
    if (!size) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    ctx.setTransform(size/600,0,0,size/600,size/2,size/2);
    ctx.clearRect(-300,-300,600,600);
    const a = progress*3.8-.8, b = .52+.42*Math.sin(progress*6);
    const ca=Math.cos(a), sa=Math.sin(a), cb=Math.cos(b), sb=Math.sin(b);
    const paths = rings.map(ring => {
      const path = new Path2D();
      let depth = 0;
      for (const [x,y,z] of ring) {
        const v = x*sa+y*ca;
        const d = v*sb+z*cb;
        const scale = 855/(10-d);
        path.lineTo((x*ca-y*sa)*scale,(v*cb-z*sb)*scale);
        depth += d/ring.length;
      }
      return {path,depth};
    });
    for (const {path,depth} of paths.sort((a,b)=>a.depth-b.depth)) {
      const light = Math.min(1,Math.max(0,.48+depth*.26));
      ctx.fillStyle = 'rgba(13,17,36,.42)';
      ctx.fill(path);
      ctx.lineWidth = 1+light;
      ctx.strokeStyle = 'rgb('+(127+128*light)+','+(71+145*light)+','+(90+78*light)+')';
      ctx.stroke(path);
    }
  };
}

const icons = ['M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18','M3 18l7-8 4 4 7-10M14 4h7v7','M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z'];

export function Skills() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = section.current!;
    const draw = sculpture(canvas.current!);
    const media = gsap.matchMedia();
    let progress = .45;
    const observer = new ResizeObserver(() => draw(progress));
    observer.observe(canvas.current!);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const rotation = {value:0};
      const render = () => draw(progress = rotation.value);
      render();
      gsap.to(rotation,{value:1,ease:'none',onUpdate:render,scrollTrigger:{
        trigger:el,start:'top bottom',end:'bottom top',scrub:.45
      }});
      el.querySelectorAll('.skill-row').forEach(row => {
        gsap.from(row.querySelectorAll('h3,li'),{opacity:0,y:18,rotateX:-40,stagger:.045,duration:.65,ease:'power3.out',
          scrollTrigger:{trigger:row,start:'top 92%',once:true}});
      });
      return () => draw(progress = .45);
    });
    return () => { observer.disconnect(); media.revert(); };
  },[]);
  return <section id="skills" className="skills shell ink" ref={section} aria-labelledby="skills-title">
    <div className="skill-art">
      <p className="eyebrow">02 / SKILLS</p>
      <h2 id="skills-title">My <em>skills.</em></h2>
      <canvas ref={canvas} aria-hidden="true"/>
    </div>
    <div className="skill-list">{content.skills.map(({group,items},i)=>
      <div className="skill-row" key={group}>
        <h3><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]}/></svg>{group}</h3>
        <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
      </div>
    )}</div>
  </section>;
}
