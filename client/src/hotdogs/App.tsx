import { useEffect, useMemo, useState } from 'react'
import { START_AT, TWITCH_CHANNEL } from './config'
import { pad, readStartFromLocation, splitDuration } from './time'

function useNow(intervalMs: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

export default function App() {
  const start = useMemo(
    () => readStartFromLocation(window.location.search, START_AT),
    [],
  )
  const now = useNow(250)
  const parent = window.location.hostname
  const playerSrc = `https://player.twitch.tv/?channel=${encodeURIComponent(TWITCH_CHANNEL)}&parent=${encodeURIComponent(parent)}`

  const remaining = start ? start.getTime() - now : null
  const parts = remaining === null ? null : splitDuration(remaining)

  return (
    <div className="page">
      <p>
        My sister said I couldn't eat 24 hot dogs in a single sitting. I think I can. $20 is on the line. I will not lose. Watch here:
      </p>

      <div className="timer">
        {start && parts ? (
          <p>
            {parts.started ? 'Elapsed' : 'Starts in'}: {parts.days}d {pad(parts.hours)}:
            {pad(parts.minutes)}:{pad(parts.seconds)}
          </p>
        ) : (
          <p>Start time not set.</p>
        )}
      </div>

      <iframe
        className="stream"
        src={playerSrc}
        title={`${TWITCH_CHANNEL} live stream`}
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    </div>
  )
}
