/** Very light animated smoke drifting from both sides. */
export function SiteSmoke() {
  return (
    <div className="site-smoke" aria-hidden>
      <svg className="site-smoke-defs" width="0" height="0" aria-hidden>
        <defs>
          <filter
            id="smoke-turbulence"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.04"
              numOctaves="3"
              seed="3"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="28s"
                values="0.012 0.04;0.018 0.03;0.01 0.045;0.012 0.04"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="48"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
      </svg>

      <div className="site-smoke-side site-smoke-side--left">
        <span className="site-smoke-wisp site-smoke-wisp--1" />
        <span className="site-smoke-wisp site-smoke-wisp--2" />
        <span className="site-smoke-wisp site-smoke-wisp--3" />
        <span className="site-smoke-wisp site-smoke-wisp--4" />
      </div>

      <div className="site-smoke-side site-smoke-side--right">
        <span className="site-smoke-wisp site-smoke-wisp--1" />
        <span className="site-smoke-wisp site-smoke-wisp--2" />
        <span className="site-smoke-wisp site-smoke-wisp--3" />
        <span className="site-smoke-wisp site-smoke-wisp--4" />
      </div>
    </div>
  )
}
