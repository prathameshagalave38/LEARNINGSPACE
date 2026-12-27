interface SpriteIconProps {
  src: string
  cols: number
  rows: number
  index: number
  size?: number
  label: string
  className?: string
}

export function SpriteIcon({
  src,
  cols,
  rows,
  index,
  size = 64,
  label,
  className = 'mx-auto',
}: SpriteIconProps) {
  const col = index % cols
  const row = Math.floor(index / cols)
  const posX = cols > 1 ? (col / (cols - 1)) * 100 : 0
  const posY = rows > 1 ? (row / (rows - 1)) * 100 : 0

  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundImage: `url(${src})`,
        backgroundSize: `${cols * 100}% ${rows * 100}%`,
        backgroundPosition: `${posX}% ${posY}%`,
        backgroundRepeat: 'no-repeat',
      }}
      className={`shrink-0 rounded-lg bg-[#FFFFFF] ${className}`}
    />
  )
}
