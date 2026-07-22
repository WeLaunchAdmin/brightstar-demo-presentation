const CONTROL_TOWER_URL = 'https://ebitda19.welaunch.ai/brightstar/demo'

export default function ControlTowerButton() {
  return (
    <>
      <style>{styles}</style>
      <div className="ct-widget">
        <a
          href={CONTROL_TOWER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ct-btn"
          aria-label="Explore Control Tower"
        >
          <span className="ct-icon-wrap">
            <ControlTowerIcon />
          </span>
          <span className="ct-label">Explore Control Tower</span>
        </a>
      </div>
    </>
  )
}

function ControlTowerIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

const styles = `
  .ct-widget {
    position: fixed;
    bottom: 40px;
    right: 40px;
    z-index: 9999;
    display: flex;
    align-items: center;
    pointer-events: none;
    filter: drop-shadow(0 18px 40px rgba(0,0,0,0.55)) drop-shadow(0 4px 12px rgba(0,0,0,0.4));
  }

  .ct-btn {
    pointer-events: all;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 16px 30px 16px 16px;
    border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.16);
    background: rgba(10,10,10,0.96);
    backdrop-filter: blur(16px);
    color: rgba(255,255,255,0.92);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.01em;
    cursor: pointer;
    text-decoration: none;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 0 6px rgba(79,129,255,0.06);
    white-space: nowrap;
    transform: scale(1);
  }

  .ct-btn:hover {
    border-color: rgba(79,129,255,0.6);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.08) inset, 0 0 0 8px rgba(79,129,255,0.14);
    transform: scale(1.035) translateY(-2px);
  }

  .ct-btn:active {
    transform: scale(1.01) translateY(0);
  }

  .ct-icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4F81FF 0%, #2C38C3 100%);
    flex-shrink: 0;
    box-shadow: 0 0 0 4px rgba(79,129,255,0.12);
  }

  .ct-label { line-height: 1; }
`
