import { useId, useState } from 'react';
import { ArrowLeftRight, MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({ title, subtitle, image, beforeImage, afterImage, treatment, index }) {
  const [position, setPosition] = useState(50);
  const id = useId();
  return <article className="comparison-card">
    <div className={`comparison-images comparison-${index}`}>
      <img className="comparison-after" src={afterImage || image} alt={`Illustrative portrait for ${title}`} loading="lazy" />
      <div className={`comparison-before ${beforeImage ? "original-image" : ""}`} style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} aria-hidden="true">
        <img src={beforeImage || image} alt="" loading="lazy" />
      </div>
      <span className="image-tag before-tag">Before</span><span className="image-tag after-tag">After</span>
      <div className="comparison-divider" style={{ left: `${position}%` }} aria-hidden="true"><span><MoveHorizontal size={23} /></span></div>
      <input type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} className="comparison-input" aria-label={`${title} before and after comparison`} aria-valuetext={`${position}% before, ${100 - position}% after`} aria-describedby={id} />
      <span className="drag-hint"><ArrowLeftRight size={13} /> Drag to compare</span>
    </div>
    <div className="comparison-info"><div><h3>{title}</h3><p id={id}>{subtitle}</p></div><span className="pill">{treatment}</span></div>
  </article>;
}

