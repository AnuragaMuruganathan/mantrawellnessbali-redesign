/** The three wave lines from the Mantra logo, drawn as a seamless strip. */
function wavePath(y: number, amp: number, period: number, width: number) {
  let d = `M0 ${y}`;
  for (let x = 0; x < width; x += period) {
    d += ` q${period / 4} ${-amp * 2} ${period / 2} 0 t${period / 2} 0`;
  }
  return d;
}

function Strip({ stroke, opacity }: { stroke: string; opacity: number }) {
  const W = 1200;
  return (
    <svg viewBox={`0 0 ${W} 34`} preserveAspectRatio="none" aria-hidden="true">
      {[7, 17, 27].map((y, i) => (
        <path key={y} d={wavePath(y, 2.6 + i * 0.6, 150, W)} fill="none" stroke={stroke} strokeOpacity={opacity} strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

export default function Waves({ stroke = "#FAF7F5", opacity = 0.55, className = "" }: { stroke?: string; opacity?: number; className?: string }) {
  return (
    <div className={`waves ${className}`} aria-hidden="true">
      <div className="waves__track">
        <Strip stroke={stroke} opacity={opacity} />
        <Strip stroke={stroke} opacity={opacity} />
      </div>
    </div>
  );
}
