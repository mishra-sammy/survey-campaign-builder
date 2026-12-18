export default function CrossIcon({ cross }) {
  const { style, size, color, fillColor, strokeColor, customIcon } = cross;

  if (customIcon) {
    return <img src={customIcon} alt="close" width={size} height={size} style={{ objectFit: 'contain' }} />;
  }

  let shape = null;
  if (style === 'circle') {
    shape = <circle cx="12" cy="12" r="11" fill={fillColor} stroke={strokeColor} strokeWidth="1" />;
  } else if (style === 'square') {
    shape = <rect x="1" y="1" width="22" height="22" rx="5" fill={fillColor} stroke={strokeColor} strokeWidth="1" />;
  }

  const d = shape ? 'M8 8l8 8M16 8l-8 8' : 'M6 6l12 12M18 6L6 18';

  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {shape}
      <path
        d={d}
        stroke={color}
        strokeWidth={style === 'bold' ? 3 : 1.8}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}