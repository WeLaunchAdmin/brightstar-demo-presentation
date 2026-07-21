import {
  useConversationControls,
  useConversationStatus,
  useConversationMode,
  useConversationInput,
} from '@elevenlabs/react'
import { useCallback, useState } from 'react'

const AGENT_ID = 'agent_5601ky0ajh10e9etzg0ha0sw842y'

export default function ElevenLabsWidget() {
  const { startSession, endSession, setVolume } = useConversationControls()
  const { status } = useConversationStatus()
  const { isSpeaking, isListening } = useConversationMode()
  const { setMuted } = useConversationInput()

  const [isPaused, setIsPaused] = useState(false)

  const isConnected = status === 'connected'
  const isConnecting = status === 'connecting'

  const handleStart = useCallback(async () => {
    if (isConnecting) return
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true })
      startSession({ agentId: AGENT_ID })
      setIsPaused(false)
    } catch {
      alert('Microphone access is required to talk to the voice agent.')
    }
  }, [isConnecting, startSession])

  const handlePause = useCallback(() => {
    setMuted(true)               // stop mic input
    setVolume({ volume: 0 })     // silence agent output
    setIsPaused(true)
  }, [setMuted, setVolume])

  const handleResume = useCallback(() => {
    setMuted(false)              // restore mic input
    setVolume({ volume: 1 })     // restore agent output
    setIsPaused(false)
  }, [setMuted, setVolume])

  const handleEnd = useCallback(() => {
    setIsPaused(false)
    endSession()
  }, [endSession])

  const modeLabel = isPaused
    ? 'Paused'
    : isSpeaking
    ? 'Speaking…'
    : isListening
    ? 'Listening…'
    : 'Connected'

  return (
    <>
      <style>{styles}</style>
      <div className="el-widget">

        {/* ── Idle / Connecting ── */}
        {!isConnected && (
          <button
            className={`el-start-btn ${isConnecting ? 'el-start-btn--connecting' : ''}`}
            onClick={handleStart}
            disabled={isConnecting}
            aria-label="Talk to Brightstar"
          >
            <span className="el-icon-wrap">
              {isConnecting ? <SpinnerIcon /> : <MicIcon />}
            </span>
            <span className="el-label">
              {isConnecting ? 'Connecting…' : 'Talk to Brightstar'}
            </span>
          </button>
        )}

        {/* ── Connected ── */}
        {isConnected && (
          <div className="el-controls">
            <div className={`el-status ${isPaused ? 'el-status--muted' : isSpeaking ? 'el-status--speaking' : 'el-status--listening'}`}>
              <span className="el-status-dot" />
              <span className="el-status-label">{modeLabel}</span>
            </div>

            {isPaused ? (
              <button className="el-ctrl-btn el-ctrl-btn--resume" onClick={handleResume}>
                <ResumeIcon />
                <span>Resume</span>
              </button>
            ) : (
              <button className="el-ctrl-btn el-ctrl-btn--pause" onClick={handlePause}>
                <PauseIcon />
                <span>Pause</span>
              </button>
            )}

            <button className="el-ctrl-btn el-ctrl-btn--end" onClick={handleEnd}>
              <EndIcon />
              <span>End</span>
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  )
}

function SpinnerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="el-spin">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}

function ResumeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  )
}

function EndIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

const styles = `
  .el-widget {
    position: fixed;
    bottom: 40px;
    left: 120px;
    z-index: 9999;
    display: flex;
    align-items: center;
    pointer-events: none;
    filter: drop-shadow(0 18px 40px rgba(0,0,0,0.55)) drop-shadow(0 4px 12px rgba(0,0,0,0.4));
  }

  .el-start-btn {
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
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.15s;
    box-shadow: 0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 0 6px rgba(79,129,255,0.06);
    white-space: nowrap;
    transform: scale(1);
  }

  .el-start-btn:hover {
    border-color: rgba(79,129,255,0.6);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.08) inset, 0 0 0 8px rgba(79,129,255,0.14);
    transform: scale(1.035) translateY(-2px);
  }

  .el-start-btn:active { transform: scale(1.01) translateY(0); }

  .el-start-btn--connecting {
    opacity: 0.7;
    cursor: default;
    transform: scale(1);
  }

  .el-icon-wrap {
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

  .el-icon-wrap svg { width: 19px; height: 19px; }

  .el-label { line-height: 1; }

  .el-controls {
    pointer-events: all;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 100px;
    border: 1px solid rgba(79,129,255,0.38);
    background: rgba(9,9,16,0.97);
    backdrop-filter: blur(16px);
    box-shadow: 0 0 0 1px rgba(255,255,255,0.05) inset, 0 0 0 6px rgba(79,129,255,0.1);
    transform: scale(1.06);
  }

  .el-status {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 8px 16px 8px 12px;
    border-radius: 100px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.01em;
    white-space: nowrap;
    background: rgba(255,255,255,0.06);
  }

  .el-status-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .el-status--listening .el-status-dot {
    background: #4F81FF;
    animation: el-pulse-dot 1.6s ease-in-out infinite;
  }
  .el-status--listening .el-status-label { color: rgba(255,255,255,0.75); }

  .el-status--speaking .el-status-dot {
    background: #4F81FF;
    animation: el-pulse-dot 0.65s ease-in-out infinite;
  }
  .el-status--speaking .el-status-label { color: #fff; }

  .el-status--muted .el-status-dot { background: rgba(255,255,255,0.25); }
  .el-status--muted .el-status-label { color: rgba(255,255,255,0.4); }

  @keyframes el-pulse-dot {
    0%, 100% { opacity: 1;   transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.65); }
  }

  .el-ctrl-btn {
    pointer-events: all;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.12);
    background: rgba(255,255,255,0.07);
    color: rgba(255,255,255,0.85);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.12s;
    white-space: nowrap;
  }

  .el-ctrl-btn:hover { background: rgba(255,255,255,0.12); transform: scale(1.05) translateY(-1px); }
  .el-ctrl-btn:active { transform: scale(1.0) translateY(0); }

  .el-ctrl-btn--pause:hover {
    border-color: rgba(255,200,60,0.45);
    color: rgb(255,210,80);
  }

  .el-ctrl-btn--resume {
    border-color: rgba(79,129,255,0.4);
    background: rgba(79,129,255,0.12);
    color: #7aaeff;
  }
  .el-ctrl-btn--resume:hover {
    background: rgba(79,129,255,0.22);
    border-color: rgba(79,129,255,0.65);
    color: #fff;
  }

  .el-ctrl-btn--end:hover {
    border-color: rgba(255,80,80,0.45);
    color: rgb(255,100,100);
  }

  .el-spin {
    animation: el-spin-anim 0.85s linear infinite;
  }
  @keyframes el-spin-anim {
    to { transform: rotate(360deg); }
  }
`
