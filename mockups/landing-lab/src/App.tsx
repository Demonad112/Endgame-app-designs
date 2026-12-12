// Step-1 gate: primitives sheet. Page.tsx (O/P/Q/L) and Harness.tsx replace this next.
import './styles/landing.css';
import { character, upNext } from './data';
import { SealTrio, Segments, Trough, ReadinessRing, ReliquaryRing, Filigree, Etched, HexMark, CountUp } from './components/primitives';

export default function App() {
  const motion = !window.location.hash.includes('m=off');
  return (
    <div className="lp" data-motion={motion ? 'on' : 'off'} style={{ minHeight: '100vh', padding: 48 }}>
      <div className="lp-grain" />
      <div style={{ position: 'relative', display: 'grid', gap: 32, maxWidth: 1100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <HexMark size={32} />
          <h1 className="engrave" style={{ fontFamily: 'Garamond', fontSize: 36, margin: 0 }}>Primitives sheet</h1>
        </div>
        <Etched dia />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          <section className="pl-1" style={{ padding: 24 }}><p className="title-s">L1 plate</p></section>
          <section className="pl-2" style={{ padding: 24 }}><p className="title-s">L2 plate</p></section>
          <section className="pl-3 framed" style={{ padding: 24, position: 'relative' }}><Filigree /><p className="title-s">L3 framed + filigree</p></section>
        </div>
        <section className="pl-2" style={{ padding: 32, display: 'flex', gap: 48, alignItems: 'center' }}>
          <SealTrio grades={character.grades} />
          <ReadinessRing ready={1} total={4} tones={['good', 'warn', 'pending', 'pending']} />
          <ReliquaryRing value={character.defence} aFrom={character.aFrom} sFrom={character.sFrom} motion={motion} />
          <div className="n"><CountUp to={5182} motion={motion} format={(n) => n.toLocaleString('en-US')} /></div>
        </section>
        <section className="pl-2" style={{ padding: 32, display: 'grid', gap: 20 }}>
          <Segments n={32} done={upNext.done} cur={upNext.done} />
          <Trough v={character.defence} pins={[{ at: character.aFrom, label: 'A' }, { at: character.sFrom, label: 'S', s: true }]} />
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-primary">Analyse</button>
            <button className="btn btn-secondary">Mark done</button>
            <span className="chip good">Good</span><span className="chip gold">Patch 0.5.5</span>
          </div>
        </section>
      </div>
    </div>
  );
}
