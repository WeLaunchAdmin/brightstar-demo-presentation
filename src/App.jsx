import ElevenLabsWidget from './components/ElevenLabsWidget'
import ControlTowerButton from './components/ControlTowerButton'

export default function App() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <iframe
        src="/deck.html"
        title="Brightstar Capital Deck"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        allow="autoplay"
      />
      <ElevenLabsWidget />
      <ControlTowerButton />
    </div>
  )
}
