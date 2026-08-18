import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Logo: React.FC<{ dark?: boolean; className?: string }> = ({ dark, className }) => {
  return (
    <div
      className={`flex items-baseline tracking-widest transition-transform duration-300 hover:scale-105 select-none ${className || ''}`}
      style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: '28px',
        color: dark ? '#FAF4E8' : '#1F2A4A',
      }}
    >
      <span className="font-semibold text-3xl">S</span>
      <span className="relative -top-2 text-xs font-serif text-[#C9A24B] opacity-90 mx-0.5">○○</span>
      <span className="text-[#C9A24B] italic font-serif text-3xl">æ</span>
      <span className="font-normal text-3xl">lig</span>
    </div>
  );
};

export const Star: React.FC<IconProps> = ({ size = 16, color = "#C9A24B", className, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style}>
    <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" fill={color} />
  </svg>
);

export const Moon: React.FC<IconProps> = ({ size = 32, color = "#C9A24B", className, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style}>
    <path
      d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.7 6.7 0 1 0 10.5 10.5Z"
      fill={color}
    />
  </svg>
);

export const Sun: React.FC<IconProps> = ({ size = 80, color = "#C9A24B", className, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} style={style}>
    <circle cx="50" cy="50" r="18" stroke={color} strokeWidth="2" />
    <circle cx="50" cy="50" r="8" fill={color} opacity="0.3" />
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16;
      const rad = (angle * Math.PI) / 180;
      const inner = 24;
      const outer = i % 2 === 0 ? 46 : 38;
      return (
        <line
          key={i}
          x1={50 + inner * Math.cos(rad)}
          y1={50 + inner * Math.sin(rad)}
          x2={50 + outer * Math.cos(rad)}
          y2={50 + outer * Math.sin(rad)}
          stroke={color}
          strokeWidth={i % 2 === 0 ? "1.8" : "1.2"}
          strokeLinecap="round"
        />
      );
    })}
  </svg>
);

export const Compass: React.FC<IconProps> = ({ size = 64, color = "#C9A24B", className, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} style={style}>
    <circle cx="50" cy="50" r="42" stroke={color} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    <circle cx="50" cy="50" r="34" stroke={color} strokeWidth="1.5" />
    <path d="M50 8 L58 45 L50 92 L42 45 Z" fill={color} opacity="0.9" />
    <path d="M8 50 L45 42 L92 50 L45 58 Z" fill={color} opacity="0.6" />
    <circle cx="50" cy="50" r="4" fill="#0A122E" />
  </svg>
);

export const SideWave: React.FC<{ height?: number; style?: React.CSSProperties; flip?: boolean; color?: string }> = ({
  height = 260,
  style,
  flip = false,
  color = "#C9A24B"
}) => {
  const w = 46;
  return (
    <svg
      width={w}
      height={height}
      viewBox={`0 0 ${w} ${height}`}
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        transform: flip ? "scaleX(-1)" : undefined,
        ...style,
      }}
    >
      {[0, 7, 14].map((offset, i) => (
        <path
          key={i}
          d={`M${w - 4 - offset} 0
              C ${w - 30 - offset} ${height * 0.18}, ${w + 6 - offset} ${height * 0.36}, ${w - 26 - offset} ${height * 0.5}
              C ${w - 46 - offset} ${height * 0.62}, ${w + 2 - offset} ${height * 0.8}, ${w - 20 - offset} ${height}`}
          stroke={color}
          strokeWidth="1.4"
          opacity={0.65 - i * 0.18}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
};

export const FlowWave: React.FC<{ width?: number; height?: number; style?: React.CSSProperties; flip?: boolean; color?: string }> = ({
  width = 520,
  height = 340,
  style,
  flip = false,
  color = "#C9A24B"
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        transform: flip ? "scaleX(-1)" : undefined,
        ...style,
      }}
    >
      {[0, 14, 28].map((offset, i) => (
        <path
          key={i}
          d={`M0 ${20 + offset * 0.6}
              C ${width * 0.35} ${-10 + offset}, ${width * 0.4} ${height * 0.35 + offset}, ${width * 0.62} ${height * 0.38 + offset}
              C ${width * 0.86} ${height * 0.42 + offset}, ${width * 0.9} ${height * 0.75 + offset}, ${width} ${height * 0.82 + offset}`}
          stroke={color}
          strokeWidth="1.5"
          opacity={0.5 - i * 0.14}
        />
      ))}
    </svg>
  );
};

export const Divider: React.FC<{ light?: boolean; className?: string }> = ({ light, className }) => (
  <div className={`flex justify-center items-center my-12 md:my-16 ${className || ''}`}>
    <div className="flex items-center gap-4">
      <span className={`w-16 md:w-28 h-[1px] ${light ? 'bg-[#C9A24B]/40' : 'bg-[#C9A24B]'}`} />
      <Star size={16} color="#C9A24B" className="animate-spin" style={{ animationDuration: '24s' }} />
      <span className={`w-16 md:w-28 h-[1px] ${light ? 'bg-[#C9A24B]/40' : 'bg-[#C9A24B]'}`} />
    </div>
  </div>
);
