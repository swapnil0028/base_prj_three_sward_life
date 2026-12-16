import { memo, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { SWORDS } from '../data/swords';

function ProceduralSword({ sword, dragging }) {
  const group = useRef(null);
  const { invalidate } = useThree();
  useFrame((_, delta) => { if (!dragging) group.current.rotation.y += delta * 0.22; invalidate(); });
  const shape = sword.type;
  const bladeScale = shape === 'Rapier' ? [0.13, 2.1, 0.12] : shape === 'Claymore' ? [0.48, 1.95, 0.18] : [0.3, 1.9, 0.15];
  return <group ref={group} rotation={[0, 0, -0.12]}>
    <mesh position={[0, 0.62, 0]}><boxGeometry args={bladeScale} /><meshStandardMaterial color={sword.accent} metalness={0.8} roughness={0.22} emissive={sword.accent} emissiveIntensity={0.14} /></mesh>
    <mesh position={[0, -0.42, 0]}><boxGeometry args={[1.05, 0.12, 0.2]} /><meshStandardMaterial color="#d3a45e" metalness={0.7} roughness={0.28} /></mesh>
    <mesh position={[0, -0.86, 0]}><cylinderGeometry args={[0.1, 0.13, 0.75, 8]} /><meshStandardMaterial color="#39251c" roughness={0.72} /></mesh>
    <mesh position={[0, -1.3, 0]}><sphereGeometry args={[0.17, 12, 8]} /><meshStandardMaterial color="#d3a45e" metalness={0.65} roughness={0.3} /></mesh>
  </group>;
}

const SwordViewer3D = memo(function SwordViewer3D({ sword, activeChapter = 0, onSelect }) {
  const boxRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const dragX = useRef(0);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => { const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '160px' }); if (boxRef.current) observer.observe(boxRef.current); return () => observer.disconnect(); }, []);
  const move = e => { if (!dragging) return; setRotation(v => v + (e.clientX - dragX.current) * 0.012); dragX.current = e.clientX; };
  const selected = SWORDS[activeChapter] || sword;
  return <section className="viewer-section" id="armory-3d"><div className="container viewer-grid"><div><p className="hero__eyebrow">Turn the relic</p><h2 className="section-heading">The Celestial Armory</h2><p className="hero__desc">A blade wrought in light and metal. Drag to behold its shape, or choose a chapter to summon another relic.</p><div className="viewer-tabs">{SWORDS.map((s, i) => <button key={s.id} className={`viewer-tab ${activeChapter === i ? 'is-active' : ''}`} onClick={() => onSelect?.(i)}>{s.type}</button>)}</div></div><div className="viewer-canvas-box" ref={boxRef} onPointerDown={e => { setDragging(true); dragX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)}>{visible ? <Canvas dpr={[1, 1.5]} frameloop={reduced ? 'demand' : 'always'} camera={{ position: [0, 0, 5], fov: 42 }}><ambientLight intensity={1.5} /><directionalLight position={[3, 4, 5]} intensity={2} /><ProceduralSword sword={selected} dragging={dragging} /><group rotation={[0, rotation, 0]} /></Canvas> : <div className="viewer-fallback">The armory sleeps beyond the veil</div>}<span className="viewer-caption">{selected.name} · {selected.type}</span></div></div></section>;
});
export default SwordViewer3D;
