import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Pause, Play, X } from 'lucide-react';
import { galleryItems } from '../data.js';

export default function GalleryCarousel() {
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);
  const swipe = useRef(null);
  const dragged = useRef(false);
  const filtered = galleryItems.filter(item => category === 'All' || item.category === category);
  const current = filtered[index % filtered.length];
  const next = filtered[(index + 1) % filtered.length];
  const move = (direction) => setIndex(i => (i + direction + filtered.length) % filtered.length);
  useEffect(() => {
    if (paused || hovered || focused || lightbox !== null || filtered.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % filtered.length), 5500);
    return () => clearInterval(timer);
  }, [paused, hovered, focused, lightbox, filtered.length]);
  useEffect(() => {
    if (lightbox !== null) { dialogRef.current?.showModal(); document.body.style.overflow = 'hidden'; }
    else { dialogRef.current?.close(); document.body.style.overflow = ''; }
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);
  const openImage = () => { if (!dragged.current) setLightbox(index); };
  return <div className="gallery-carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
    <div className="gallery-tabs" role="group" aria-label="Filter gallery by category">{['All', 'Smile Results', 'Clinic Interior', 'Our Team', 'Equipment'].map(tab => <button key={tab} onClick={() => { setCategory(tab); setIndex(0); }} className={category === tab ? 'active' : ''} aria-pressed={category === tab}>{tab}</button>)}</div>
    <div className={`gallery-stage ${filtered.length === 1 ? 'single-slide' : ''}`}>
      <button className="gallery-main" aria-label={`Enlarge ${current.title}`} onClick={openImage}
        onPointerDown={e => { swipe.current = e.clientX; dragged.current = false; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={e => { if (swipe.current !== null && Math.abs(e.clientX - swipe.current) > 40) dragged.current = true; }}
        onPointerUp={e => { if (swipe.current !== null && Math.abs(e.clientX - swipe.current) > 40) { move(e.clientX < swipe.current ? 1 : -1); dragged.current = true; } swipe.current = null; }}
        onPointerCancel={() => { swipe.current = null; }} onPointerLeave={() => { swipe.current = null; }}>
        <img key={current.image} src={current.image} alt={current.title} loading="lazy" draggable="false" />
        <span className="gallery-expand"><Expand size={19} /></span>
        <span className="gallery-caption"><span>{current.category}</span><strong>{current.title}</strong><small>{current.description}</small></span>
      </button>
      {filtered.length > 1 && <button className="gallery-preview" onClick={() => move(1)} aria-label={`Next image: ${next.title}`}><img src={next.image} alt={next.title} loading="lazy" draggable="false" /><span className="preview-caption"><span>UP NEXT</span><strong>{next.title}</strong><ArrowUpRight size={25} /></span></button>}
    </div>
    <div className="carousel-controls"><span className="gallery-count">{String(index + 1).padStart(2, '0')} <span>/ {String(filtered.length).padStart(2, '0')}</span></span><div className="carousel-dots">{filtered.map((item, i) => <button key={item.image} onClick={() => setIndex(i)} className={i === index ? 'active' : ''} aria-label={`Show image ${i + 1}: ${item.title}`} aria-current={i === index ? 'true' : undefined} />)}</div><div className="carousel-arrows"><button className="icon-button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play gallery slideshow' : 'Pause gallery slideshow'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button><button className="icon-button" onClick={() => move(-1)} aria-label="Previous gallery image" disabled={filtered.length < 2}><ArrowLeft size={19} /></button><button className="icon-button dark" onClick={() => move(1)} aria-label="Next gallery image" disabled={filtered.length < 2}><ArrowRight size={19} /></button></div></div>
    <dialog ref={dialogRef} className="lightbox" onCancel={() => setLightbox(null)} onClick={e => { if (e.target === e.currentTarget) setLightbox(null); }} aria-label="Full-size gallery image">
      <button autoFocus className="lightbox-close icon-button" onClick={() => setLightbox(null)} aria-label="Close full-size image"><X /></button>
      {lightbox !== null && <div className="lightbox-content"><img src={filtered[lightbox % filtered.length].image} alt={filtered[lightbox % filtered.length].title} /><div><button className="icon-button" onClick={() => setLightbox(i => (i - 1 + filtered.length) % filtered.length)} aria-label="Previous full-size image"><ArrowLeft /></button><p>{filtered[lightbox % filtered.length].title}<small>Stock photography · illustrative gallery</small></p><button className="icon-button" onClick={() => setLightbox(i => (i + 1) % filtered.length)} aria-label="Next full-size image"><ArrowRight /></button></div></div>}
    </dialog>
  </div>;
}
