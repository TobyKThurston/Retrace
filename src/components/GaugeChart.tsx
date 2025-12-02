'use client';

interface GaugeChartProps {
  value: number;
  max: number;
  colors: string[];
}

export function GaugeChart({ value, max, colors }: GaugeChartProps) {
  const percentage = Math.min(Math.max(value / max, 0), 1);
  
  // Needle calculations
  // 0% = -180deg (Left), 100% = 0deg (Right)
  const angleDeg = -180 + (percentage * 180);
  const angleRad = (angleDeg * Math.PI) / 180;
  
  const cx = 100;
  const cy = 80;
  const r = 70; // Radius of the arc
  const needleLen = 55;
  
  const x2 = cx + needleLen * Math.cos(angleRad);
  const y2 = cy + needleLen * Math.sin(angleRad);

  // Helper to create arc path definitions
  // startAngle and endAngle are in degrees from -180 (left) to 0 (right)
  const createArc = (startAngle: number, endAngle: number) => {
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const xStart = cx + r * Math.cos(startRad);
    const yStart = cy + r * Math.sin(startRad);
    const xEnd = cx + r * Math.cos(endRad);
    const yEnd = cy + r * Math.sin(endRad);

    // For an arc less than 180 degrees, large-arc-flag is 0
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return `M ${xStart} ${yStart} A ${r} ${r} 0 ${largeArcFlag} 1 ${xEnd} ${yEnd}`;
  };

  return (
    <div className="relative w-full max-w-[200px] mx-auto aspect-[2/1]">
      <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
        {/* Background Track */}
        <path
          d={createArc(-180, 0)}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="24"
          strokeLinecap="round"
        />
        
        {/* Segment 1: Teal (-180 to -120) */}
        <path
          d={createArc(-180, -120)}
          fill="none"
          stroke={colors[0]}
          strokeWidth="24"
          strokeLinecap="round"
          // No round cap on the right end to merge seamlessly? 
          // Actually, "round" cap makes them disjointed. Let's use butt cap for internal joins if we want seamless.
          // But the design usually has rounded ends overall. 
          // Let's try simple overlapping arcs with rounded ends for the whole gauge if it was single color.
          // For multi-color segments, let's try to make them visually distinct but aligned.
        />
        
        {/* Segment 2: Yellow (-120 to -60) */}
        {/* To make them look connected, we can overlap slightly or use butt caps. 
            If we want the "pill" look, we can just draw one long arc and mask it, or use gradient.
            Let's try distinct segments with a small gap or just butt caps for the middle.
        */}
        <path
          d={createArc(-120, -60)}
          fill="none"
          stroke={colors[1]}
          strokeWidth="24"
          strokeLinecap="round" 
          // Overlapping slightly to hide the join artifacts if rounded?
          // Actually, let's just draw them clean.
        />

        {/* Segment 3: Green (-60 to 0) */}
        <path
          d={createArc(-60, 0)}
          fill="none"
          stroke={colors[2]}
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* 
           Alternative "Gradient" look using a single path with a linear gradient definition 
           This often looks smoother than segmented lines.
        */}
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="50%" stopColor={colors[1]} />
            <stop offset="100%" stopColor={colors[2]} />
          </linearGradient>
        </defs>
        
        {/* Re-draw the full colored arc over the segments to see if gradient is preferred. 
            If you prefer distinct blocks, comment this out. 
            The user said "lines... are not lining up", implying the segmentation was messy.
            A single gradient arc is perfectly aligned by definition.
        */}
        <path
          d={createArc(-180, 0)}
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth="24"
          strokeLinecap="round"
          className="opacity-90"
        />

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={x2}
          y2={y2}
          stroke="#1e293b"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Needle Pivot */}
        <circle cx={cx} cy={cy} r="6" fill="#1e293b" />
      </svg>
    </div>
  );
}
