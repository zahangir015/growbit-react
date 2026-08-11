export function LineChart({ points }) {
  const width = 620
  const height = 190
  const path = points
    .map((value, index) => {
      const x = 24 + (index / Math.max(points.length - 1, 1)) * (width - 44)
      const y = 18 + (1 - value / 100) * (height - 48)
      return `${index ? 'L' : 'M'} ${x} ${y}`
    })
    .join(' ')
  const chartBottom = height - 30
  const areaPath = `${path} L ${width - 20} ${chartBottom} L 24 ${chartBottom} Z`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-4 w-full" role="img" aria-label="Progress over time">
      <path d={areaPath} fill="#f4f4f5" />
      {[0, 25, 50, 75, 100].map((value) => {
        const y = 18 + (1 - value / 100) * (height - 48)
        return (
          <g key={value}>
            <line x1="24" x2={width - 20} y1={y} y2={y} stroke="#e4e4e7" strokeDasharray="3 4" />
            <text x="0" y={y + 4} fontSize="9" fill="#a1a1aa">{value}</text>
          </g>
        )
      })}
      <path d={path} fill="none" stroke="#18181b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={width - 20} cy={18 + (1 - points.at(-1) / 100) * (height - 48)} r="4" fill="#18181b" />
    </svg>
  )
}
