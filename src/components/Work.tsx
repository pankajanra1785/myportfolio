import { useRef, useState, type PointerEvent } from 'react';
import gsap from 'gsap';
import { content } from '../data/content';

type Project = (typeof content.projects)[number];
type AvailableMedia = { image: boolean; video: boolean };
const mediaUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

async function mediaExists(path: string, kind: 'image/' | 'video/'): Promise<boolean> {
  try {
    const response = await fetch(mediaUrl(path), { method: 'HEAD' });
    return response.ok && (response.headers.get('content-type') || '').startsWith(kind);
  } catch { return false; }
}

function Media({ project, available, onUnavailable }: { project: Project; available: AvailableMedia; onUnavailable: () => void }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  if (available.video && !videoFailed) return <video key={project.preview.video} src={mediaUrl(project.preview.video)} poster={available.image ? mediaUrl(project.preview.image) : undefined} autoPlay muted loop playsInline preload="metadata" onError={() => { setVideoFailed(true); if (!available.image || imageFailed) onUnavailable(); }} />;
  if (available.image && !imageFailed) return <img key={project.preview.image} src={mediaUrl(project.preview.image)} alt={`${content.labels.previewAlt} ${project.name}`} loading="lazy" onError={() => { setImageFailed(true); onUnavailable(); }} />;
  return null;
}

export function Work() {
  const { projects, labels } = content;
  const [active, setActive] = useState<{ project: Project; available: AvailableMedia } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [mobileMedia, setMobileMedia] = useState<Record<number, AvailableMedia>>({});
  const cache = useRef<Record<string, AvailableMedia>>({});
  const sequence = useRef(0);
  const preview = useRef<HTMLDivElement>(null);
  const lookup = async (project: Project) => {
    if (cache.current[project.name]) return cache.current[project.name];
    const [image, video] = await Promise.all([project.preview.image.endsWith('.svg') || mediaExists(project.preview.image, 'image/'), mediaExists(project.preview.video, 'video/')]);
    return cache.current[project.name] = { image, video };
  };
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!preview.current || event.pointerType !== 'mouse') return;
    const width = Math.min(480, window.innerWidth - 32);
    gsap.to(preview.current, { x: Math.max(16, Math.min(event.clientX + 18, window.innerWidth - width - 16)), y: Math.max(16, Math.min(event.clientY - width * .31, window.innerHeight - width * .625 - 16)), duration: .28, ease: 'power3.out', overwrite: 'auto' });
  };
  const enter = async (event: PointerEvent<HTMLAnchorElement>, project: Project) => {
    if (event.pointerType !== 'mouse') return;
    setActive(null);
    move(event);
    const request = ++sequence.current;
    const available = await lookup(project);
    if (request === sequence.current && (available.image || available.video)) setActive({ project, available });
  };
  const leave = () => { sequence.current++; setActive(null); };
  const toggle = async (index: number, project: Project) => {
    if (open === index) { setOpen(null); return; }
    setOpen(index);
    const available = await lookup(project);
    setMobileMedia(previous => ({ ...previous, [index]: available }));
  };
  const summary = (project: Project, index: number) => <><span className="project-number">{String(index + 1).padStart(2, '0')}</span><span className="project-copy"><span className="project-name">{project.name}</span><span className="project-pitch">{project.pitch}</span><span className="project-features">{project.features.map(feature => <span key={feature}>• {feature}</span>)}</span><span className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</span></span><span className="project-arrow" aria-hidden="true">↗</span></>;
  return <section className="work shell" id="work" aria-labelledby="work-title"><div className="work-top ink"><p className="eyebrow">{labels.projectsEyebrow}</p><span className="eyebrow">{String(projects.length).padStart(2, '0')} {labels.projectCount}</span></div><div className="work-heading ink"><h2 id="work-title"><span className="line-mask"><span className="work-line">{labels.workHeading}</span></span><span className="line-mask"><span className="work-line italic">{labels.workAccent}</span></span></h2><p>{labels.workIntro}</p></div>
    <div className="project-list">{projects.map((project, index) => <article className="project-row" key={project.name}>
      <a className="project-link desktop-row ink" href={project.url} target="_blank" rel="noopener noreferrer" onPointerEnter={event => { void enter(event, project); }} onPointerLeave={event => { if (!(event.relatedTarget instanceof Node && preview.current?.contains(event.relatedTarget))) leave(); }}>{summary(project, index)}<span className="sr-only">{labels.linkSuffix}</span></a>
      <button className="project-link mobile-row ink" type="button" aria-expanded={open === index} aria-controls={`detail-${index}`} onClick={() => { void toggle(index, project); }}>{summary(project, index)}</button>
      {open === index && <div id={`detail-${index}`} className="project-details"><div className="ink"><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul><a href={project.url} target="_blank" rel="noopener noreferrer">{labels.openProject} ↗ <span className="sr-only">{labels.linkSuffix}</span></a></div>{mobileMedia[index] && (mobileMedia[index].image || mobileMedia[index].video) && <a className="mobile-media" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={project.name + " - " + labels.linkSuffix}><Media project={project} available={mobileMedia[index]} onUnavailable={() => setMobileMedia(previous => ({ ...previous, [index]: { image: false, video: false } }))} /></a>}</div>}
    </article>)}</div>
    <div className={`floating-preview ${active ? 'visible' : ''}`} ref={preview} onPointerLeave={leave}>{active && <a className="preview-inner" href={active.project.url} target="_blank" rel="noopener noreferrer" aria-label={active.project.name + " - " + labels.linkSuffix}><Media key={active.project.name} project={active.project} available={active.available} onUnavailable={() => setActive(null)} /></a>}</div>
  </section>;
}
