import { motion } from 'framer-motion'

const GIN_MOTES = [
  { id: 'g1', left: '12%', bottom: '8%', size: 4, delay: 0, duration: 3.6, drift: 14 },
  { id: 'g2', left: '26%', bottom: '18%', size: 3, delay: 0.5, duration: 4.2, drift: -10 },
  { id: 'g3', left: '42%', bottom: '10%', size: 5, delay: 1.1, duration: 3.9, drift: 18 },
  { id: 'g4', left: '58%', bottom: '22%', size: 3, delay: 0.3, duration: 4.6, drift: -14 },
  { id: 'g5', left: '72%', bottom: '12%', size: 4, delay: 1.5, duration: 3.4, drift: 10 },
  { id: 'g6', left: '84%', bottom: '26%', size: 3, delay: 0.8, duration: 4.1, drift: -12 },
  { id: 'g7', left: '18%', bottom: '38%', size: 2.5, delay: 1.9, duration: 3.8, drift: 12 },
  { id: 'g8', left: '66%', bottom: '42%', size: 3.5, delay: 1.3, duration: 4.4, drift: -8 },
  { id: 'g9', left: '34%', bottom: '28%', size: 2.5, delay: 2.2, duration: 3.7, drift: 9 },
  { id: 'g10', left: '88%', bottom: '10%', size: 4, delay: 0.6, duration: 4.5, drift: -15 },
]

const NARUTO_EMBERS = [
  { id: 'n1', left: '10%', bottom: '6%', size: 5, delay: 0, duration: 2.7, drift: 22, gold: true },
  { id: 'n2', left: '22%', bottom: '14%', size: 4, delay: 0.35, duration: 3.1, drift: -16, gold: false },
  { id: 'n3', left: '34%', bottom: '8%', size: 6, delay: 0.7, duration: 2.5, drift: 26, gold: true },
  { id: 'n4', left: '48%', bottom: '18%', size: 3.5, delay: 0.2, duration: 3.3, drift: -18, gold: false },
  { id: 'n5', left: '60%', bottom: '10%', size: 5, delay: 1.0, duration: 2.8, drift: 20, gold: true },
  { id: 'n6', left: '74%', bottom: '16%', size: 4, delay: 0.55, duration: 3.0, drift: -14, gold: false },
  { id: 'n7', left: '86%', bottom: '8%', size: 5.5, delay: 1.25, duration: 2.6, drift: 16, gold: true },
  { id: 'n8', left: '16%', bottom: '30%', size: 3, delay: 1.5, duration: 2.9, drift: 18, gold: false },
  { id: 'n9', left: '54%', bottom: '32%', size: 4.5, delay: 0.9, duration: 3.2, drift: -20, gold: true },
  { id: 'n10', left: '78%', bottom: '28%', size: 3.5, delay: 1.7, duration: 2.7, drift: 14, gold: false },
  { id: 'n11', left: '40%', bottom: '24%', size: 3, delay: 1.35, duration: 3.4, drift: 12, gold: true },
  { id: 'n12', left: '90%', bottom: '22%', size: 4, delay: 0.4, duration: 2.8, drift: -16, gold: false },
]

const SENKU_FORMULAS = [
  { id: 's1', text: 'E = mc²', left: '8%', bottom: '16%', delay: 0, duration: 5.2, drift: 10 },
  { id: 's2', text: '10B%', left: '68%', bottom: '20%', delay: 0.8, duration: 4.8, drift: -12 },
  { id: 's3', text: 'H₂O', left: '22%', bottom: '34%', delay: 1.6, duration: 5.4, drift: 8 },
  { id: 's4', text: 'Fe₂O₃', left: '64%', bottom: '44%', delay: 2.1, duration: 5.0, drift: -10 },
  { id: 's5', text: 'O(log n)', left: '14%', bottom: '56%', delay: 1.1, duration: 5.6, drift: 14 },
  { id: 's6', text: 'C₆H₁₂O₆', left: '54%', bottom: '12%', delay: 2.6, duration: 4.9, drift: -8 },
]

const MORIARTY_GLYPHS = [
  { id: 'm1', symbol: '♔', left: '12%', bottom: '14%', delay: 0.1, duration: 5.8, drift: 10 },
  { id: 'm2', symbol: '∑', left: '76%', bottom: '22%', delay: 1.2, duration: 5.2, drift: -12 },
  { id: 'm3', symbol: '♛', left: '24%', bottom: '40%', delay: 2.0, duration: 6.1, drift: 8 },
  { id: 'm4', symbol: 'π', left: '70%', bottom: '48%', delay: 0.7, duration: 5.4, drift: -10 },
  { id: 'm5', symbol: '◆', left: '46%', bottom: '18%', delay: 1.6, duration: 4.8, drift: 6 },
  { id: 'm6', symbol: '♞', left: '82%', bottom: '12%', delay: 2.5, duration: 5.9, drift: -8 },
]

const KIT_PETALS = [
  { id: 'k1', left: '10%', top: '-8%', size: 8, delay: 0, duration: 5.2, drift: 32, warm: true },
  { id: 'k2', left: '24%', top: '-10%', size: 6, delay: 0.9, duration: 5.8, drift: -24, warm: false },
  { id: 'k3', left: '40%', top: '-6%', size: 9, delay: 1.7, duration: 4.9, drift: 28, warm: true },
  { id: 'k4', left: '56%', top: '-12%', size: 6.5, delay: 0.4, duration: 6.1, drift: -20, warm: false },
  { id: 'k5', left: '70%', top: '-8%', size: 7.5, delay: 2.2, duration: 5.4, drift: 26, warm: true },
  { id: 'k6', left: '84%', top: '-10%', size: 6, delay: 1.3, duration: 5.6, drift: -28, warm: false },
  { id: 'k7', left: '18%', top: '12%', size: 5.5, delay: 2.8, duration: 5.0, drift: 22, warm: false },
  { id: 'k8', left: '64%', top: '10%', size: 7, delay: 3.1, duration: 5.5, drift: -18, warm: true },
  { id: 'k9', left: '88%', top: '8%', size: 6, delay: 0.7, duration: 6.0, drift: -24, warm: true },
  { id: 'k10', left: '34%', top: '6%', size: 5, delay: 2.5, duration: 5.3, drift: 18, warm: false },
]

const ICHIGO_WISPS = [
  { id: 'i1', left: '12%', bottom: '10%', size: 5.5, delay: 0, duration: 3.4, drift: 16, orange: false },
  { id: 'i2', left: '24%', bottom: '20%', size: 4, delay: 0.5, duration: 3.9, drift: -14, orange: true },
  { id: 'i3', left: '38%', bottom: '12%', size: 6, delay: 1.0, duration: 3.2, drift: 20, orange: false },
  { id: 'i4', left: '52%', bottom: '24%', size: 3.5, delay: 0.3, duration: 4.1, drift: -16, orange: true },
  { id: 'i5', left: '66%', bottom: '14%', size: 5, delay: 1.4, duration: 3.6, drift: 14, orange: false },
  { id: 'i6', left: '80%', bottom: '22%', size: 4.5, delay: 0.8, duration: 3.8, drift: -18, orange: true },
  { id: 'i7', left: '16%', bottom: '40%', size: 3.5, delay: 1.8, duration: 3.5, drift: 12, orange: true },
  { id: 'i8', left: '72%', bottom: '36%', size: 4, delay: 1.2, duration: 4.0, drift: -12, orange: false },
  { id: 'i9', left: '88%', bottom: '12%', size: 5, delay: 0.6, duration: 3.3, drift: -15, orange: false },
  { id: 'i10', left: '44%', bottom: '30%', size: 3, delay: 2.1, duration: 3.7, drift: 10, orange: true },
]

function GinFX() {
  return (
    <div className="spirit-fx spirit-fx-gin" aria-hidden="true">
      {/* Rotating spirit pressure seal */}
      <motion.svg
        viewBox="0 0 140 140"
        className="spirit-fx-gin-seal"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="70"
          cy="70"
          r="56"
          fill="none"
          stroke="rgba(103, 232, 249, 0.24)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="70"
          cy="70"
          r="42"
          fill="none"
          stroke="rgba(165, 243, 252, 0.18)"
          strokeWidth="0.9"
          strokeDasharray="18 8 4 8"
        />
      </motion.svg>

      {/* Shinso katana silver-cyan light slash */}
      <motion.div
        className="spirit-fx-gin-slash"
        style={{ rotate: -36 }}
        initial={{ x: '-75%', y: 210, opacity: 0 }}
        animate={{
          x: ['-75%', '75%', '75%'],
          y: [210, -210, -210],
          opacity: [0, 0.95, 0],
        }}
        transition={{
          duration: 4.2,
          times: [0, 0.2, 0.32],
          repeat: Infinity,
          repeatDelay: 1.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* Rising Reiatsu frost motes */}
      {GIN_MOTES.map((mote) => (
        <motion.span
          key={mote.id}
          className="spirit-fx-mote spirit-fx-mote-gin"
          style={{ left: mote.left, bottom: mote.bottom, width: mote.size, height: mote.size }}
          animate={{
            y: [0, -110],
            x: [0, mote.drift],
            opacity: [0, 0.9, 0],
            scale: [0.5, 1.15, 0.4],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

function NarutoFX() {
  return (
    <div className="spirit-fx spirit-fx-naruto" aria-hidden="true">
      {/* Swirling Rasengan Chakra Spiral */}
      <div className="spirit-fx-rasengan">
        <motion.svg
          viewBox="0 0 120 120"
          className="spirit-fx-rasengan-outer"
          animate={{ rotate: 360 }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        >
          <defs>
            <radialGradient id="rasenganCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#fb923c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="34" fill="url(#rasenganCore)" />
          <path
            d="M60 12 A48 48 0 0 1 106 48"
            fill="none"
            stroke="#fed7aa"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M60 108 A48 48 0 0 1 14 72"
            fill="none"
            stroke="#fb923c"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M22 36 A42 42 0 0 1 92 28"
            fill="none"
            stroke="#fde047"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 120 120"
          className="spirit-fx-rasengan-inner"
          animate={{ rotate: -360, scale: [0.94, 1.07, 0.94] }}
          transition={{
            rotate: { duration: 3.8, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <circle
            cx="60"
            cy="60"
            r="26"
            fill="none"
            stroke="#fef08a"
            strokeWidth="1.3"
            strokeDasharray="16 10 8 10"
            opacity="0.75"
          />
          <circle
            cx="60"
            cy="60"
            r="16"
            fill="none"
            stroke="#fb923c"
            strokeWidth="1.4"
            strokeDasharray="12 8"
            opacity="0.85"
          />
        </motion.svg>
      </div>

      {/* Chakra wind gust streak */}
      <motion.div
        className="spirit-fx-naruto-gust"
        style={{ rotate: -18 }}
        animate={{
          x: ['-115%', '135%'],
          opacity: [0, 0.8, 0],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* Rising Will-of-Fire Chakra Embers */}
      {NARUTO_EMBERS.map((ember) => (
        <motion.span
          key={ember.id}
          className={`spirit-fx-mote ${ember.gold ? 'spirit-fx-mote-gold' : 'spirit-fx-mote-fire'}`}
          style={{ left: ember.left, bottom: ember.bottom, width: ember.size, height: ember.size }}
          animate={{
            y: [0, -135],
            x: [0, ember.drift, ember.drift * 0.5],
            opacity: [0, 1, 0],
            scale: [0.6, 1.25, 0.3],
          }}
          transition={{
            duration: ember.duration,
            delay: ember.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

function SenkuFX() {
  return (
    <div className="spirit-fx spirit-fx-senku" aria-hidden="true">
      {/* Subtle scientific blueprint grid */}
      <div className="spirit-fx-senku-grid" />

      {/* Precision emerald scanner sweep */}
      <motion.div
        className="spirit-fx-senku-scan"
        animate={{ y: ['-15%', '115%'], opacity: [0, 0.85, 0.85, 0] }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          repeatDelay: 0.9,
          ease: 'linear',
        }}
      />

      {/* Spinning Atomic Orbital Diagram */}
      <div className="spirit-fx-atom">
        <svg viewBox="0 0 120 120" className="spirit-fx-atom-svg">
          <motion.g
            style={{ transformBox: 'view-box', transformOrigin: '60px 60px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse
              cx="60"
              cy="60"
              rx="46"
              ry="17"
              fill="none"
              stroke="rgba(52, 211, 153, 0.56)"
              strokeWidth="1.2"
            />
            <circle cx="106" cy="60" r="3.2" fill="#d9f99d" />
          </motion.g>
          <motion.g
            style={{ transformBox: 'view-box', transformOrigin: '60px 60px' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse
              cx="60"
              cy="60"
              rx="46"
              ry="17"
              transform="rotate(60 60 60)"
              fill="none"
              stroke="rgba(163, 230, 53, 0.45)"
              strokeWidth="1.1"
            />
            <circle cx="83" cy="20" r="2.8" fill="#6ee7b7" />
          </motion.g>
          <motion.g
            style={{ transformBox: 'view-box', transformOrigin: '60px 60px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 17, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse
              cx="60"
              cy="60"
              rx="46"
              ry="17"
              transform="rotate(120 60 60)"
              fill="none"
              stroke="rgba(52, 211, 153, 0.38)"
              strokeWidth="1.1"
            />
            <circle cx="37" cy="100" r="2.6" fill="#a3e635" />
          </motion.g>
          <motion.circle
            cx="60"
            cy="60"
            r="5"
            fill="#34d399"
            animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformBox: 'view-box', transformOrigin: '60px 60px' }}
          />
        </svg>
      </div>

      {/* Floating formulas */}
      {SENKU_FORMULAS.map((item) => (
        <motion.span
          key={item.id}
          className="spirit-fx-formula"
          style={{ left: item.left, bottom: item.bottom }}
          animate={{
            y: [0, -76],
            x: [0, item.drift],
            opacity: [0, 0.82, 0.72, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.text}
        </motion.span>
      ))}
    </div>
  )
}

function MoriartyFX() {
  return (
    <div className="spirit-fx spirit-fx-moriarty" aria-hidden="true">
      {/* Regal diagonal crimson-gold velvet spotlight sweep */}
      <motion.div
        className="spirit-fx-moriarty-beam"
        style={{ skewX: -22 }}
        animate={{
          x: ['-120%', '260%'],
          opacity: [0, 0.85, 0],
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* Victorian gold filigree SVG corner frames */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="spirit-fx-filigree">
        <motion.path
          d="M6 22 V6 H22"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M78 6 H94 V22"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M6 78 V94 H22"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M78 94 H94 V78"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Floating aristocratic chess & mathematical motes */}
      {MORIARTY_GLYPHS.map((glyph) => (
        <motion.span
          key={glyph.id}
          className="spirit-fx-chess"
          style={{ left: glyph.left, bottom: glyph.bottom }}
          animate={{
            y: [0, -88],
            x: [0, glyph.drift],
            opacity: [0, 0.78, 0],
            rotate: [0, glyph.drift > 0 ? 12 : -12],
          }}
          transition={{
            duration: glyph.duration,
            delay: glyph.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {glyph.symbol}
        </motion.span>
      ))}
    </div>
  )
}

function KitFX() {
  return (
    <div className="spirit-fx spirit-fx-kit" aria-hidden="true">
      {/* Prismatic warm-twilight light refraction ray */}
      <motion.div
        className="spirit-fx-kit-prism"
        style={{ rotate: -26 }}
        animate={{
          x: ['-110%', '170%'],
          opacity: [0, 0.72, 0],
        }}
        transition={{
          duration: 5.8,
          repeat: Infinity,
          repeatDelay: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* Glimmering Prism Diamond Crest */}
      <motion.svg
        viewBox="0 0 100 100"
        className="spirit-fx-kit-crest"
        animate={{ rotate: [0, 180, 360], scale: [0.94, 1.06, 0.94] }}
        transition={{
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
          scale: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <polygon
          points="50,8 88,50 50,92 12,50"
          fill="none"
          stroke="rgba(253, 230, 196, 0.52)"
          strokeWidth="1.2"
        />
        <polygon
          points="50,20 76,50 50,80 24,50"
          fill="none"
          stroke="rgba(244, 114, 182, 0.45)"
          strokeWidth="1"
        />
        <circle cx="50" cy="50" r="3.2" fill="#fde6c4" opacity="0.85" />
      </motion.svg>

      {/* Drifting sunlit twilight petals */}
      {KIT_PETALS.map((petal) => (
        <motion.span
          key={petal.id}
          className={`spirit-fx-petal ${petal.warm ? 'spirit-fx-petal-warm' : 'spirit-fx-petal-rose'}`}
          style={{
            left: petal.left,
            top: petal.top,
            width: petal.size,
            height: petal.size * 0.62,
          }}
          animate={{
            y: [0, 360],
            x: [0, petal.drift, petal.drift * 0.4, petal.drift * 1.15],
            rotate: [0, 140, 290],
            opacity: [0, 0.92, 0.85, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

function IchigoFX() {
  return (
    <div className="spirit-fx spirit-fx-ichigo" aria-hidden="true">
      {/* Getsuga Tensho sweeping crescent energy wave */}
      <motion.svg
        viewBox="0 0 220 220"
        className="spirit-fx-getsuga"
        initial={{ x: '-90%', y: '75%', opacity: 0, scale: 0.82 }}
        animate={{
          x: ['-90%', '85%', '85%'],
          y: ['75%', '-75%', '-75%'],
          opacity: [0, 0.96, 0],
          scale: [0.82, 1.12, 1.12],
        }}
        transition={{
          duration: 4.0,
          times: [0, 0.24, 0.38],
          repeat: Infinity,
          repeatDelay: 1.3,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <defs>
          <linearGradient id="getsugaArc" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.1" />
            <stop offset="48%" stopColor="#93c5fd" stopOpacity="0.95" />
            <stop offset="76%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M28 190 Q 95 62, 198 22 Q 124 88, 52 198 Z"
          fill="url(#getsugaArc)"
        />
      </motion.svg>

      {/* Subtle Bankai spirit aura pulse ring */}
      <motion.div
        className="spirit-fx-ichigo-ring"
        animate={{ scale: [0.85, 1.18, 0.85], opacity: [0.18, 0.42, 0.18] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Drifting Soul Society wisps & orange reiatsu sparks */}
      {ICHIGO_WISPS.map((wisp) => (
        <motion.span
          key={wisp.id}
          className={`spirit-fx-mote ${wisp.orange ? 'spirit-fx-mote-ichigo-orange' : 'spirit-fx-mote-ichigo-blue'}`}
          style={{ left: wisp.left, bottom: wisp.bottom, width: wisp.size, height: wisp.size }}
          animate={{
            y: [0, -125],
            x: [0, wisp.drift, wisp.drift * 0.4],
            opacity: [0, 0.95, 0],
            scale: [0.55, 1.2, 0.35],
          }}
          transition={{
            duration: wisp.duration,
            delay: wisp.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

function CharacterCardFX({ characterId, reducedMotion }) {
  if (reducedMotion) return null

  switch (characterId) {
    case 'gin':
      return <GinFX />
    case 'naruto':
      return <NarutoFX />
    case 'senku':
      return <SenkuFX />
    case 'moriarty':
      return <MoriartyFX />
    case 'kit':
      return <KitFX />
    case 'ichigo':
      return <IchigoFX />
    default:
      return <GinFX />
  }
}

export default CharacterCardFX
