import { content } from '../data/content';
export function Header() {
  const { identity, labels } = content;
  return <header className="header shell ink"><a href="#top" className="mark" aria-label={`${identity.name} — ${labels.home}`}>PU<span>.</span></a><nav aria-label={labels.navigation}><a href="#work">{labels.work}</a><a href="#skills">Skills</a><a href="#profile">{labels.about}</a><a className="nav-contact magnetic" href={"https://wa.me/" + identity.phone.replace(/\D/g, "")} target="_blank" rel="noopener noreferrer" aria-label="Contact on WhatsApp">{labels.contact} <span aria-hidden="true">↗</span></a></nav></header>;
}
