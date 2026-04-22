// avatars.jsx — 手描き風の動物シルエット（サツジン=無し、かわいいトーン）

function Avatar({ kind, size = 72, color = '#bfa98a', ring = true }) {
  // 基本: まる顔＋耳（種類別）＋小さな目
  const s = size;
  const stroke = '#2d2a26';
  const sw = Math.max(1.5, s * 0.028);

  // 耳形状
  const ears = (() => {
    if (kind === 'cat') return (
      <g>
        <path d={`M ${s*0.22} ${s*0.28} L ${s*0.18} ${s*0.05} L ${s*0.42} ${s*0.19} Z`} fill={color} stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
        <path d={`M ${s*0.78} ${s*0.28} L ${s*0.82} ${s*0.05} L ${s*0.58} ${s*0.19} Z`} fill={color} stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
      </g>
    );
    if (kind === 'rabbit') return (
      <g>
        <ellipse cx={s*0.34} cy={s*0.12} rx={s*0.07} ry={s*0.22} fill={color} stroke={stroke} strokeWidth={sw}/>
        <ellipse cx={s*0.66} cy={s*0.12} rx={s*0.07} ry={s*0.22} fill={color} stroke={stroke} strokeWidth={sw}/>
        <ellipse cx={s*0.34} cy={s*0.15} rx={s*0.025} ry={s*0.12} fill="#f3d0cf"/>
        <ellipse cx={s*0.66} cy={s*0.15} rx={s*0.025} ry={s*0.12} fill="#f3d0cf"/>
      </g>
    );
    if (kind === 'bear') return (
      <g>
        <circle cx={s*0.24} cy={s*0.24} r={s*0.12} fill={color} stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.76} cy={s*0.24} r={s*0.12} fill={color} stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.24} cy={s*0.24} r={s*0.055} fill="#f3d0cf"/>
        <circle cx={s*0.76} cy={s*0.24} r={s*0.055} fill="#f3d0cf"/>
      </g>
    );
    if (kind === 'fox') return (
      <g>
        <path d={`M ${s*0.18} ${s*0.32} L ${s*0.10} ${s*0.03} L ${s*0.46} ${s*0.20} Z`} fill={color} stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
        <path d={`M ${s*0.82} ${s*0.32} L ${s*0.90} ${s*0.03} L ${s*0.54} ${s*0.20} Z`} fill={color} stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
        <path d={`M ${s*0.20} ${s*0.22} L ${s*0.15} ${s*0.10} L ${s*0.33} ${s*0.17} Z`} fill="#fff" opacity="0.85"/>
        <path d={`M ${s*0.80} ${s*0.22} L ${s*0.85} ${s*0.10} L ${s*0.67} ${s*0.17} Z`} fill="#fff" opacity="0.85"/>
      </g>
    );
    return null;
  })();

  // 鼻・口（種類で少し変える）
  const face = (() => {
    const cx = s*0.5;
    const nose = kind === 'rabbit'
      ? <path d={`M ${cx-s*0.03} ${s*0.58} L ${cx+s*0.03} ${s*0.58} L ${cx} ${s*0.62} Z`} fill="#2d2a26"/>
      : <ellipse cx={cx} cy={s*0.60} rx={s*0.035} ry={s*0.025} fill="#2d2a26"/>;
    return (
      <g>
        {/* ほっぺ */}
        <circle cx={s*0.32} cy={s*0.62} r={s*0.06} fill="#f0b4a8" opacity="0.55"/>
        <circle cx={s*0.68} cy={s*0.62} r={s*0.06} fill="#f0b4a8" opacity="0.55"/>
        {/* 目（閉じたカーブで手描き感） */}
        <path d={`M ${s*0.36} ${s*0.50} q ${s*0.04} ${-s*0.04} ${s*0.08} 0`} stroke={stroke} strokeWidth={sw*1.2} fill="none" strokeLinecap="round"/>
        <path d={`M ${s*0.56} ${s*0.50} q ${s*0.04} ${-s*0.04} ${s*0.08} 0`} stroke={stroke} strokeWidth={sw*1.2} fill="none" strokeLinecap="round"/>
        {nose}
      </g>
    );
  })();

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ display: 'block' }}>
      {ring && (
        <circle cx={s*0.5} cy={s*0.52} r={s*0.48} fill="#fff7e8" />
      )}
      {/* 顔 */}
      <circle cx={s*0.5} cy={s*0.55} r={s*0.36}
        fill={color} stroke={stroke} strokeWidth={sw} />
      {ears}
      {face}
    </svg>
  );
}

// 容疑者ID→耳種別マッピング
const SUSPECT_KIND = {
  neko: 'cat',
  usagi: 'rabbit',
  kuma: 'bear',
  kitsune: 'fox',
};

// シルエット（結果画面の大きな表示用） — 黒っぽい塗りに
function AvatarSilhouette({ kind, size = 180, color = '#2d2a26' }) {
  return <Avatar kind={kind} size={size} color={color} ring={false} />;
}

// 証拠のアイコン（手描きの枠）
function EvidenceGlyph({ id, size = 44 }) {
  const s = size;
  const stroke = '#2d2a26';
  const sw = 1.6;
  const glyphs = {
    pen: (
      <g>
        <path d={`M ${s*0.22} ${s*0.72} L ${s*0.70} ${s*0.24} L ${s*0.80} ${s*0.34} L ${s*0.32} ${s*0.82} Z`} fill="#E84C3D" stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
        <path d={`M ${s*0.22} ${s*0.72} L ${s*0.14} ${s*0.88} L ${s*0.32} ${s*0.82}`} fill="#fff" stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
      </g>
    ),
    footprint: (
      <g>
        <ellipse cx={s*0.5} cy={s*0.6} rx={s*0.22} ry={s*0.3} fill="#6C8FB2" stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.32} cy={s*0.22} r={s*0.07} fill="#6C8FB2" stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.5} cy={s*0.15} r={s*0.07} fill="#6C8FB2" stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.68} cy={s*0.22} r={s*0.07} fill="#6C8FB2" stroke={stroke} strokeWidth={sw}/>
      </g>
    ),
    key: (
      <g>
        <circle cx={s*0.32} cy={s*0.5} r={s*0.18} fill="none" stroke="#C9A84A" strokeWidth={sw*2}/>
        <path d={`M ${s*0.50} ${s*0.50} L ${s*0.82} ${s*0.50} M ${s*0.72} ${s*0.50} L ${s*0.72} ${s*0.64} M ${s*0.82} ${s*0.50} L ${s*0.82} ${s*0.70}`} stroke="#C9A84A" strokeWidth={sw*2} strokeLinecap="round" fill="none"/>
      </g>
    ),
    note: (
      <g>
        <path d={`M ${s*0.22} ${s*0.18} L ${s*0.78} ${s*0.18} L ${s*0.78} ${s*0.70} L ${s*0.60} ${s*0.70} L ${s*0.48} ${s*0.82} L ${s*0.36} ${s*0.66} L ${s*0.22} ${s*0.82} Z`} fill="#fff2b8" stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/>
        <path d={`M ${s*0.30} ${s*0.32} L ${s*0.70} ${s*0.32} M ${s*0.30} ${s*0.44} L ${s*0.62} ${s*0.44} M ${s*0.30} ${s*0.56} L ${s*0.55} ${s*0.56}`} stroke={stroke} strokeWidth={sw*0.8} strokeLinecap="round"/>
      </g>
    ),
    log: (
      <g>
        <rect x={s*0.22} y={s*0.18} width={s*0.56} height={s*0.66} rx={s*0.04} fill="#fff" stroke={stroke} strokeWidth={sw}/>
        <path d={`M ${s*0.30} ${s*0.34} L ${s*0.70} ${s*0.34} M ${s*0.30} ${s*0.48} L ${s*0.68} ${s*0.48} M ${s*0.30} ${s*0.62} L ${s*0.60} ${s*0.62}`} stroke={stroke} strokeWidth={sw*0.8}/>
        <circle cx={s*0.70} cy={s*0.66} r={s*0.06} fill="#b07aa1"/>
      </g>
    ),
    camera: (
      <g>
        <rect x={s*0.18} y={s*0.30} width={s*0.64} height={s*0.44} rx={s*0.04} fill="#3d4a5c" stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.50} cy={s*0.52} r={s*0.12} fill="#fff" stroke={stroke} strokeWidth={sw}/>
        <circle cx={s*0.50} cy={s*0.52} r={s*0.05} fill="#2d2a26"/>
        <rect x={s*0.36} y={s*0.22} width={s*0.28} height={s*0.10} fill="#3d4a5c" stroke={stroke} strokeWidth={sw}/>
      </g>
    ),
  };
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ display: 'block' }}>
      {glyphs[id]}
    </svg>
  );
}

Object.assign(window, { Avatar, AvatarSilhouette, SUSPECT_KIND, EvidenceGlyph });
