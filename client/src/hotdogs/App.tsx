import { useEffect, useMemo, useState } from 'react'
import { HOT_DOG_COUNT, START_AT, TWITCH_CHANNEL } from './config'
import { formatStart, pad, readStartFromLocation, splitDuration } from './time'

function twitchParent(): string {
  return window.location.hostname
}

function useNow(intervalMs: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

export default function App() {
  const onBetterGpt = window.location.pathname.startsWith('/hotdogs')
  const start = useMemo(
    () => readStartFromLocation(window.location.search, START_AT),
    [],
  )
  const now = useNow(250)
  const parent = twitchParent()
  const channelUrl = `https://www.twitch.tv/${TWITCH_CHANNEL}`
  const playerSrc = `https://player.twitch.tv/?channel=${encodeURIComponent(TWITCH_CHANNEL)}&parent=${encodeURIComponent(parent)}&muted=true`
  const chatSrc = `https://www.twitch.tv/embed/${encodeURIComponent(TWITCH_CHANNEL)}/chat?parent=${encodeURIComponent(parent)}&darkpopout`

  const remaining = start ? start.getTime() - now : null
  const parts = remaining === null ? null : splitDuration(remaining)

  return (
    <div className="page">
      {onBetterGpt ? (
        <a className="home-link" href="/">
          ← BetterGPT
        </a>
      ) : null}

      <header className="hero">
        <p className="eyebrow">A sitting. A sister. A score to settle.</p>
        <h1>
          <span className="hero__count">{HOT_DOG_COUNT}</span>
          hot dogs
        </h1>
        <p className="lede">
          She said I could not eat {HOT_DOG_COUNT} hot dogs in one sitting. I said I could.
          This page is the clock, and the stream, so she can watch me prove it.
        </p>
      </header>

      <section className="debate" aria-labelledby="debate-heading">
        <h2 id="debate-heading">The debate</h2>
        <div className="debate__grid">
          <article>
            <p className="debate__who">Her side</p>
            <p>{HOT_DOG_COUNT} hot dogs in one sitting is too many. I will tap out.</p>
          </article>
          <article>
            <p className="debate__who">My side</p>
            <p>I can finish all {HOT_DOG_COUNT}. The stream is the proof.</p>
          </article>
        </div>
      </section>

      <section className="clock" aria-labelledby="clock-heading">
        <h2 id="clock-heading">{parts?.started ? 'Time since the first bite' : 'Countdown to the sitting'}</h2>
        {start && parts ? (
          <>
            <p className="clock__when">
              {parts.started ? 'Started' : 'Starts'}{' '}
              <time dateTime={start.toISOString()}>{formatStart(start)}</time>
            </p>
            <div className="clock__grid" role="timer" aria-live="polite">
              <div>
                <span className="clock__value">{pad(parts.days)}</span>
                <span className="clock__label">Days</span>
              </div>
              <div>
                <span className="clock__value">{pad(parts.hours)}</span>
                <span className="clock__label">Hours</span>
              </div>
              <div>
                <span className="clock__value">{pad(parts.minutes)}</span>
                <span className="clock__label">Minutes</span>
              </div>
              <div>
                <span className="clock__value">{pad(parts.seconds)}</span>
                <span className="clock__label">Seconds</span>
              </div>
            </div>
            <p className="clock__status">
              {parts.started
                ? 'The sitting has started. Watch it live below.'
                : 'The clock is running to the exact start.'}
            </p>
          </>
        ) : (
          <p className="clock__missing">
            The start time is not locked in yet. Once it is, this clock will count down to that exact moment.
          </p>
        )}
      </section>

      <section className="stream" aria-labelledby="stream-heading">
        <div className="stream__head">
          <h2 id="stream-heading">Watch it live</h2>
          <a className="stream__link" href={channelUrl} target="_blank" rel="noreferrer">
            twitch.tv/{TWITCH_CHANNEL}
          </a>
        </div>
        <div className="stream__grid">
          <iframe
            className="stream__player"
            src={playerSrc}
            title={`${TWITCH_CHANNEL} live stream`}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
          <iframe
            className="stream__chat"
            src={chatSrc}
            title={`${TWITCH_CHANNEL} chat`}
          />
        </div>
      </section>
    </div>
  )
}
