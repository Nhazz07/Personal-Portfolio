function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. Calm Top-Horizon Architectural Spotlight */}
      <div className="bg-spotlight absolute inset-0" />

      {/* 2. Fine 52px Architectural Hairline Grid (radially masked toward top) */}
      <div className="bg-arch-grid absolute inset-x-0 top-0 h-[78vh] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_0%,black_25%,transparent_92%)]" />

      {/* 3. Subtle Bottom-Corner Counter-Wash for Depth */}
      <div className="bg-counter-glow absolute inset-0" />

      {/* 4. Tactile SVG Film-Grain Noise Overlay (kills banding, adds matte depth) */}
      <div className="bg-film-grain absolute inset-0" />
    </div>
  )
}

export default PageBackground
