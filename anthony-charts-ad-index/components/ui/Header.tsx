'use client'

interface HeaderProps {
  lastUpdated: string
  total: number
}

export default function Header({ lastUpdated, total }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: 'rgba(10,10,15,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(201,168,76,0.1)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Wordmark */}
          <div className="flex items-center gap-3">
            <div>
              <span
                className="font-display font-black text-xl tracking-tight"
                style={{ color: 'var(--gold)' }}
              >
                ANTHONY
              </span>
              <span
                className="font-display font-black text-xl tracking-tight ml-2"
                style={{ color: 'var(--paper)' }}
              >
                CHARTS
              </span>
            </div>
            <div
              className="font-mono text-xs px-2 py-0.5 rounded"
              style={{
                background: 'rgba(201,168,76,0.1)',
                border: '1px solid rgba(201,168,76,0.2)',
                color: 'var(--gold)',
              }}
            >
              AD INDEX
            </div>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-3">
              <div className="live-dot" />
              <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                {total ? `${total.toLocaleString()} ads tracked` : 'Loading...'}
              </span>
              <span
                className="font-mono text-xs px-2 py-0.5 rounded hidden lg:block"
                style={{
                  background: 'rgba(201,168,76,0.08)',
                  color: 'var(--gold)',
                  border: '1px solid rgba(201,168,76,0.15)',
                }}
              >
                Super Bowl LX · 18d post-game
              </span>
            </div>
            {lastUpdated && (
              <span className="font-mono text-xs" style={{ color: 'var(--mist)' }}>
                Updated {lastUpdated}
              </span>
            )}
            <a
              href="/methodology"
              className="font-mono text-xs uppercase tracking-wider"
              style={{ color: 'var(--mist)' }}
            >
              Methodology
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
