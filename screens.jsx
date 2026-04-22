// screens.jsx — 各画面コンポーネント

const paper = {
  bg: '#f6efe1',
  bgDeep: '#eee3ca',
  ink: '#2d2a26',
  inkSoft: '#5a5146',
  inkFaint: '#8a7f6c',
  red: '#c84a3a',
  blue: '#4a7ba6',
  yellow: '#e0b33a',
  green: '#6b8c55',
  accent: '#d97a4a',
};

// 共通: 手描き風の紙カード
function Paper({ children, style = {}, tint = '#fff8e8', rotate = 0, taped = false }) {
  return (
    <div style={{
      position: 'relative',
      background: tint,
      borderRadius: 6,
      padding: '14px 16px',
      boxShadow: '0 1px 0 rgba(45,42,38,0.08), 0 6px 14px rgba(45,42,38,0.08)',
      border: '1px solid rgba(45,42,38,0.1)',
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}>
      {taped && (
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
          width: 54, height: 16, background: 'rgba(224,179,58,0.45)',
          border: '1px dashed rgba(45,42,38,0.15)',
        }}/>
      )}
      {children}
    </div>
  );
}

// 手描き風の見出し（下線に波線）
function Heading({ children, size = 22, color = paper.ink, align = 'left' }) {
  return (
    <div style={{ textAlign: align }}>
      <div style={{
        fontFamily: '"Kaisei Decol", "Zen Kurenaido", serif',
        fontSize: size, fontWeight: 700, color,
        letterSpacing: 0.4, lineHeight: 1.25,
      }}>{children}</div>
      <svg width="120" height="8" viewBox="0 0 120 8" style={{ display: 'block', margin: align === 'center' ? '2px auto 0' : '2px 0 0' }}>
        <path d="M1 4 Q 10 1, 20 4 T 40 4 T 60 4 T 80 4 T 100 4 T 119 4"
          stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.55"/>
      </svg>
    </div>
  );
}

// 手描きボタン
function StampButton({ children, onClick, primary = false, small = false, disabled = false, color }) {
  const bg = disabled ? '#cfc5ae' : (primary ? (color || paper.red) : '#fff8e8');
  const fg = primary || disabled ? '#fff8e8' : paper.ink;
  return (
    <button onClick={disabled ? undefined : onClick} style={{
      all: 'unset', cursor: disabled ? 'not-allowed' : 'pointer', display: 'inline-flex',
      alignItems: 'center', justifyContent: 'center', gap: 6,
      fontFamily: '"Kaisei Decol", "Zen Kurenaido", serif',
      fontSize: small ? 14 : 17, fontWeight: 700, letterSpacing: 1,
      padding: small ? '8px 14px' : '12px 22px',
      background: bg, color: fg,
      border: `1.5px solid ${paper.ink}`,
      borderRadius: 10,
      boxShadow: disabled ? 'none' : `3px 3px 0 ${paper.ink}`,
      transform: 'rotate(-0.3deg)',
      textAlign: 'center',
      opacity: disabled ? 0.55 : 1,
    }}>{children}</button>
  );
}

// ─────────── タイトル画面 ───────────
function TitleScreen({ onStart }) {
  return (
    <div style={{
      minHeight: '100%', display: 'flex', flexDirection: 'column',
      padding: '90px 24px 40px', boxSizing: 'border-box',
      background: `
        radial-gradient(circle at 20% 15%, rgba(224,179,58,0.15), transparent 40%),
        radial-gradient(circle at 85% 85%, rgba(200,74,58,0.1), transparent 45%),
        ${paper.bg}`,
      position: 'relative',
    }}>
      {/* 紙の質感 */}
      <PaperTexture/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 18, position: 'relative', zIndex: 1 }}>
        <div style={{
          fontFamily: '"Zen Kurenaido", "Kaisei Decol", serif',
          fontSize: 14, color: paper.inkSoft, letterSpacing: 6, paddingLeft: 6,
        }}>WHO DID IT?</div>
        <div style={{
          fontFamily: '"Kaisei Decol", serif', fontSize: 46, fontWeight: 800,
          color: paper.ink, lineHeight: 1.05, textAlign: 'center',
          letterSpacing: 2,
        }}>
          犯人は<br/>だぁれ?
        </div>
        <div style={{
          fontFamily: '"Zen Kurenaido", serif', fontSize: 14, color: paper.inkSoft,
          marginTop: 4, textAlign: 'center', lineHeight: 1.6,
        }}>
          4人の容疑者と 6つの証拠。<br/>消去法で真犯人を見つけ出せ。
        </div>

        {/* イラスト枠 — 部員たちの集合シルエット */}
        <div style={{ marginTop: 14, display: 'flex', gap: 4, position: 'relative' }}>
          <div style={{ transform: 'translateY(8px) rotate(-6deg)' }}><Avatar kind="cat" size={66} color="#d5a678"/></div>
          <div style={{ transform: 'translateY(-4px) rotate(3deg)' }}><Avatar kind="rabbit" size={66} color="#e8d9c4"/></div>
          <div style={{ transform: 'translateY(6px) rotate(-2deg)' }}><Avatar kind="bear" size={66} color="#8a6343"/></div>
          <div style={{ transform: 'translateY(-6px) rotate(5deg)' }}><Avatar kind="fox" size={66} color="#c97a4a"/></div>
          <div style={{ position: 'absolute', top: -18, right: -10, fontFamily: '"Zen Kurenaido", serif', fontSize: 20, color: paper.red, transform: 'rotate(10deg)', fontWeight: 700 }}>?</div>
          <div style={{ position: 'absolute', top: -8, left: -14, fontFamily: '"Zen Kurenaido", serif', fontSize: 16, color: paper.blue, transform: 'rotate(-15deg)', fontWeight: 700 }}>?</div>
        </div>

        <div style={{ marginTop: 22 }}>
          <StampButton primary onClick={onStart} color={paper.red}>事件を開く →</StampButton>
        </div>

        <div style={{
          marginTop: 18, fontFamily: '"Zen Kurenaido", serif', fontSize: 12,
          color: paper.inkFaint, textAlign: 'center', letterSpacing: 2,
        }}>
          ——— File No. 01 ———<br/>
          びじゅつ部の壁の落書き事件
        </div>
      </div>
    </div>
  );
}

// ─────────── 事件概要画面 ───────────
function BriefScreen({ onNext }) {
  return (
    <ScrollPage>
      <div style={{ padding: '8px 20px 120px' }}>
        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 4 }}>
          CASE BRIEF
        </div>
        <Heading size={26}>事件の概要</Heading>

        <Paper style={{ marginTop: 18, transform: 'rotate(-0.6deg)' }} tint="#fff8e8">
          <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginBottom: 6 }}>
            {CASE.date} / {CASE.place}
          </div>
          <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 18, fontWeight: 700, color: paper.ink, lineHeight: 1.55 }}>
            {CASE.summary.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </Paper>

        {/* 現場の絵 プレースホルダ（壁に落書き） */}
        <div style={{ marginTop: 18 }}>
          <SceneIllustration/>
          <div style={{ textAlign: 'center', marginTop: 6, fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint }}>
            ——— 現場：美術部の白い壁 ———
          </div>
        </div>

        <Paper style={{ marginTop: 18, transform: 'rotate(0.4deg)' }} tint="#f1e8d2">
          <Heading size={17}>犯行時間帯</Heading>
          <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 20, fontWeight: 700, color: paper.red, marginTop: 6 }}>
            {CASE.window}
          </div>
          <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginTop: 4, lineHeight: 1.55 }}>
            ただし、部室を離れた後に戻ってきた可能性もある。<br/>
            入退室ログと防犯カメラをよく見るんだ。
          </div>
        </Paper>

        <Paper style={{ marginTop: 16, transform: 'rotate(-0.3deg)' }} tint="#fff8e8">
          <Heading size={17}>あなたの仕事</Heading>
          <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 14, color: paper.ink, marginTop: 6, lineHeight: 1.7 }}>
            <div>① 4人の <b>証言</b> を聞く</div>
            <div>② 現場の <b>証拠</b> を確かめる</div>
            <div>③ <b>メモ帳</b> で矛盾を整理する</div>
            <div>④ 犯人を <b>指名する</b></div>
          </div>
        </Paper>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={onNext}>捜査を開始する</StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

// 現場イラスト（プレースホルダ — 手描き風）
function SceneIllustration() {
  return (
    <div style={{
      position: 'relative',
      background: 'repeating-linear-gradient(45deg, #e9ddc0 0, #e9ddc0 8px, #efe3c6 8px, #efe3c6 16px)',
      border: `1.5px solid ${paper.ink}`,
      borderRadius: 8,
      height: 180, overflow: 'hidden',
      boxShadow: `3px 3px 0 ${paper.ink}`,
    }}>
      {/* 壁 */}
      <div style={{ position: 'absolute', inset: '10% 8% 20% 8%', background: '#fbf3df', border: '1px solid rgba(45,42,38,0.2)' }}/>
      {/* 床 */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '20%', background: '#d6c49e' }}/>
      {/* 落書きのブタ（シンプル） */}
      <svg width="110" height="90" viewBox="0 0 110 90" style={{ position: 'absolute', top: '22%', left: '30%' }}>
        <g stroke="#c84a3a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="55" cy="50" rx="40" ry="30"/>
          <ellipse cx="55" cy="58" rx="14" ry="10"/>
          <circle cx="50" cy="58" r="2" fill="#c84a3a"/>
          <circle cx="60" cy="58" r="2" fill="#c84a3a"/>
          <circle cx="40" cy="42" r="3" fill="#c84a3a"/>
          <circle cx="70" cy="42" r="3" fill="#c84a3a"/>
          <path d="M30 28 L38 22 L40 30" />
          <path d="M80 28 L72 22 L70 30" />
        </g>
        <text x="55" y="88" textAnchor="middle" fontFamily="Zen Kurenaido, serif" fontSize="12" fill="#c84a3a" fontWeight="700">ブヒ♡</text>
      </svg>
      {/* 赤ペン */}
      <svg width="60" height="22" viewBox="0 0 60 22" style={{ position: 'absolute', bottom: '6%', right: '12%', transform: 'rotate(-20deg)' }}>
        <rect x="8" y="6" width="42" height="10" fill="#c84a3a" stroke={paper.ink} strokeWidth="1.3"/>
        <polygon points="50,6 58,11 50,16" fill="#fff8e8" stroke={paper.ink} strokeWidth="1.3"/>
        <rect x="2" y="7" width="6" height="8" fill="#2d2a26"/>
      </svg>
    </div>
  );
}

// ─────────── 容疑者一覧 ───────────
function SuspectsScreen({ onPick, interviewed, onNext }) {
  return (
    <ScrollPage>
      <div style={{ padding: '8px 20px 120px' }}>
        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 4 }}>
          SUSPECTS · 4
        </div>
        <Heading size={26}>容疑者 4名</Heading>

        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginTop: 8, lineHeight: 1.6 }}>
          カードをタップして、証言を聞いてみよう。<br/>
          全員の話には、どこかに<span style={{ color: paper.red, fontWeight: 700 }}>矛盾</span>があるかも…？
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
          {CASE.suspects.map((s, i) => (
            <SuspectCard key={s.id} s={s} onClick={() => onPick(s.id)}
              done={interviewed.includes(s.id)}
              rotate={[-1.2, 0.8, -0.6, 1.2][i]} />
          ))}
        </div>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={onNext} disabled={interviewed.length < 4}>
            {interviewed.length < 4 ? `証言 ${interviewed.length}/4` : '現場の証拠を見る →'}
          </StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

function SuspectCard({ s, onClick, done, rotate = 0 }) {
  return (
    <div onClick={onClick} style={{
      cursor: 'pointer',
      background: '#fff8e8',
      border: `1.5px solid ${paper.ink}`,
      borderRadius: 10,
      padding: '10px 10px 12px',
      boxShadow: `3px 3px 0 ${paper.ink}`,
      transform: `rotate(${rotate}deg)`,
      position: 'relative',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}>
        <Avatar kind={SUSPECT_KIND[s.id]} size={68} color={s.color}/>
      </div>
      <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 16, fontWeight: 700, color: paper.ink, textAlign: 'center', marginTop: 6 }}>
        {s.name}
      </div>
      <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 11, color: paper.inkFaint, textAlign: 'center', marginTop: 2 }}>
        {s.role}
      </div>
      {done && (
        <div style={{
          position: 'absolute', top: -6, right: -6,
          background: paper.green, color: '#fff8e8',
          borderRadius: 9999, padding: '2px 8px',
          fontFamily: '"Zen Kurenaido", serif', fontSize: 11, fontWeight: 700,
          border: `1.5px solid ${paper.ink}`,
          transform: 'rotate(5deg)',
        }}>聴取済</div>
      )}
    </div>
  );
}

// ─────────── 証言画面（モーダル的な全画面） ───────────
function TestimonyScreen({ s, onBack, onMark }) {
  return (
    <ScrollPage>
      <div style={{ padding: '4px 20px 100px' }}>
        <button onClick={onBack} style={{
          all: 'unset', cursor: 'pointer',
          fontFamily: '"Zen Kurenaido", serif', fontSize: 14, color: paper.inkSoft,
        }}>← 戻る</button>

        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 14 }}>
          <Avatar kind={SUSPECT_KIND[s.id]} size={84} color={s.color}/>
          <div>
            <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 24, fontWeight: 800, color: paper.ink }}>
              {s.name}
            </div>
            <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft }}>
              {s.role}
            </div>
            <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.red, marginTop: 4 }}>
              アリバイ: {s.alibi}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <Heading size={16}>証言</Heading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
            {s.testimony.map((line, i) => (
              <SpeechBubble key={i} color={s.color}>
                {line.split('\n').map((t, j) => <div key={j}>{t}</div>)}
              </SpeechBubble>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={() => { onMark(s.id); onBack(); }} color={paper.green}>
            聴取を終える
          </StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

function SpeechBubble({ children, color }) {
  return (
    <div style={{ position: 'relative', background: '#fff8e8', border: `1.5px solid ${paper.ink}`, borderRadius: 14, padding: '12px 14px', boxShadow: `2px 2px 0 ${paper.ink}`, marginLeft: 6 }}>
      <div style={{
        position: 'absolute', left: -8, top: 14, width: 14, height: 14,
        background: '#fff8e8', borderLeft: `1.5px solid ${paper.ink}`, borderBottom: `1.5px solid ${paper.ink}`,
        transform: 'rotate(45deg)',
      }}/>
      <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 15, color: paper.ink, lineHeight: 1.7 }}>
        {children}
      </div>
      <div style={{ position: 'absolute', top: -6, right: 10, width: 12, height: 12, borderRadius: 9999, background: color, border: `1.5px solid ${paper.ink}` }}/>
    </div>
  );
}

// ─────────── 証拠一覧 ───────────
function EvidenceScreen({ onPick, onNext, seen }) {
  return (
    <ScrollPage>
      <div style={{ padding: '8px 20px 120px' }}>
        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 4 }}>
          EVIDENCE · 6
        </div>
        <Heading size={26}>現場の証拠</Heading>

        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginTop: 8, lineHeight: 1.6 }}>
          小さなモノほど、大きな手がかり。<br/>
          全部タップして確認してみて。
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
          {CASE.evidence.map((e, i) => (
            <EvidenceCard key={e.id} e={e} onClick={() => onPick(e.id)} seen={seen.includes(e.id)}
              rotate={[-1, 0.8, -0.6, 1.1, -0.9, 0.5][i]}/>
          ))}
        </div>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={onNext} disabled={seen.length < 6}>
            {seen.length < 6 ? `証拠 ${seen.length}/6` : 'メモで整理する →'}
          </StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

function EvidenceCard({ e, onClick, seen, rotate = 0 }) {
  return (
    <div onClick={onClick} style={{
      cursor: 'pointer',
      background: '#fff8e8',
      border: `1.5px solid ${paper.ink}`,
      borderRadius: 10,
      padding: '10px 10px 12px',
      boxShadow: `3px 3px 0 ${paper.ink}`,
      transform: `rotate(${rotate}deg)`,
      position: 'relative',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}>
        <EvidenceGlyph id={e.id} size={54}/>
      </div>
      <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, fontWeight: 700, color: paper.ink, textAlign: 'center', marginTop: 6, lineHeight: 1.3 }}>
        {e.label}
      </div>
      {seen && (
        <div style={{
          position: 'absolute', top: -6, right: -6,
          background: paper.yellow, color: paper.ink,
          borderRadius: 9999, padding: '2px 8px',
          fontFamily: '"Zen Kurenaido", serif', fontSize: 11, fontWeight: 700,
          border: `1.5px solid ${paper.ink}`,
          transform: 'rotate(5deg)',
        }}>確認</div>
      )}
    </div>
  );
}

function EvidenceDetail({ e, onBack, onMark }) {
  return (
    <ScrollPage>
      <div style={{ padding: '4px 20px 100px' }}>
        <button onClick={onBack} style={{
          all: 'unset', cursor: 'pointer',
          fontFamily: '"Zen Kurenaido", serif', fontSize: 14, color: paper.inkSoft,
        }}>← 戻る</button>

        <Paper style={{ marginTop: 14, transform: 'rotate(-0.6deg)' }} tint="#fff8e8" taped>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <EvidenceGlyph id={e.id} size={72}/>
            <div>
              <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 2 }}>
                EVIDENCE
              </div>
              <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 22, fontWeight: 800, color: paper.ink }}>
                {e.label}
              </div>
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(45,42,38,0.15)', margin: '12px 0' }}/>
          <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 16, color: paper.ink, lineHeight: 1.75 }}>
            {e.note.split('\n').map((t, j) => <div key={j}>{t}</div>)}
          </div>
        </Paper>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={() => { onMark(e.id); onBack(); }} color={paper.green}>
            メモに追加する
          </StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

// ─────────── メモ帳（矛盾の整理） ───────────
function NotebookScreen({ onNext }) {
  const [tab, setTab] = React.useState('timeline');
  return (
    <ScrollPage>
      <div style={{ padding: '8px 20px 120px' }}>
        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 4 }}>
          DETECTIVE&apos;S NOTEBOOK
        </div>
        <Heading size={26}>メモ帳</Heading>

        {/* タブ */}
        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
          {[
            { id: 'timeline', label: '時系列' },
            { id: 'alibi', label: 'アリバイ' },
            { id: 'clues', label: '手がかり' },
          ].map(t => (
            <div key={t.id} onClick={() => setTab(t.id)} style={{
              cursor: 'pointer',
              padding: '6px 12px', borderRadius: 9999,
              border: `1.5px solid ${paper.ink}`,
              background: tab === t.id ? paper.ink : '#fff8e8',
              color: tab === t.id ? '#fff8e8' : paper.ink,
              fontFamily: '"Zen Kurenaido", serif', fontSize: 13, fontWeight: 700,
            }}>{t.label}</div>
          ))}
        </div>

        {tab === 'timeline' && <TimelineView/>}
        {tab === 'alibi' && <AlibiGrid/>}
        {tab === 'clues' && <ClueList/>}

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={onNext}>犯人を指名する →</StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

function TimelineView() {
  const rows = [
    { t: '19:00', who: 'neko', label: 'ネコ先輩 退室（塾へ）', tint: '#d5a678' },
    { t: '19:30', who: 'kuma', label: 'クマ後輩 来室', tint: '#8a6343' },
    { t: '20:00', who: 'kitsune', label: 'キツネ顧問 見回り（5分）', tint: '#c97a4a' },
    { t: '20:30', who: 'kuma', label: 'クマ後輩 退室（証言）', tint: '#8a6343' },
    { t: '21:30', who: 'usagi', label: 'ウサギ部長 退室（ログ）', tint: '#e8d9c4' },
    { t: '22:00', who: 'kitsune', label: 'キツネ顧問 施錠・退校', tint: '#c97a4a' },
    { t: '22:45', who: '?', label: '小柄な人影が部室へ（カメラ）', tint: paper.red },
  ];
  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ position: 'relative', paddingLeft: 18 }}>
        <div style={{ position: 'absolute', left: 6, top: 4, bottom: 4, width: 2, background: 'rgba(45,42,38,0.25)' }}/>
        {rows.map((r, i) => (
          <div key={i} style={{ position: 'relative', marginBottom: 10 }}>
            <div style={{ position: 'absolute', left: -16, top: 8, width: 12, height: 12, borderRadius: 9999, background: r.tint, border: `1.5px solid ${paper.ink}` }}/>
            <div style={{ background: '#fff8e8', border: `1px solid ${paper.ink}`, borderRadius: 8, padding: '8px 10px', boxShadow: `2px 2px 0 ${paper.ink}` }}>
              <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 13, fontWeight: 700, color: paper.red }}>{r.t}</div>
              <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, color: paper.ink }}>{r.label}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 8, fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.red, lineHeight: 1.6 }}>
        ※ 施錠後の 22:45 に部室へ入った人物がいる…？
      </div>
    </div>
  );
}

function AlibiGrid() {
  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {CASE.suspects.map(s => (
          <div key={s.id} style={{ background: '#fff8e8', border: `1.5px solid ${paper.ink}`, borderRadius: 10, padding: '10px', boxShadow: `2px 2px 0 ${paper.ink}` }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Avatar kind={SUSPECT_KIND[s.id]} size={38} color={s.color}/>
              <div>
                <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 13, fontWeight: 700 }}>{s.name}</div>
                <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 11, color: paper.inkFaint }}>{s.role}</div>
              </div>
            </div>
            <div style={{ marginTop: 6, fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.ink, lineHeight: 1.5, minHeight: 40 }}>
              {s.alibi}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClueList() {
  const clues = [
    { t: '赤ペンはクマ後輩が持ち込み「置いて帰った」', hot: true },
    { t: '予備のカギが戸棚から消えている', hot: true },
    { t: 'カメラに映ったのは「小柄な人影」', hot: true },
    { t: '足あとは 23cm（小柄）', hot: true },
    { t: '破れたメモに「…22:30 部室で…」', hot: true },
    { t: 'キツネ顧問は 22:00 に施錠済み', hot: false },
    { t: 'ネコ先輩には塾のアリバイ', hot: false },
    { t: 'ウサギ部長の退室サインは 21:30', hot: false },
  ];
  return (
    <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {clues.map((c, i) => (
        <div key={i} style={{
          display: 'flex', gap: 10, alignItems: 'flex-start',
          background: c.hot ? 'rgba(224,179,58,0.25)' : '#fff8e8',
          border: `1.5px solid ${paper.ink}`, borderRadius: 8, padding: '8px 10px',
        }}>
          <div style={{ width: 16, height: 16, marginTop: 2, borderRadius: 4, background: c.hot ? paper.red : '#fff', border: `1.5px solid ${paper.ink}` }}/>
          <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, color: paper.ink, lineHeight: 1.55 }}>
            {c.t}
          </div>
        </div>
      ))}
      <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, marginTop: 4 }}>
        赤いチェックは 犯人像を絞る「鍵」となる手がかり。
      </div>
    </div>
  );
}

// ─────────── 指名画面 ───────────
function AccuseScreen({ onAccuse, onBack }) {
  const [pick, setPick] = React.useState(null);
  return (
    <ScrollPage>
      <div style={{ padding: '4px 20px 120px' }}>
        <button onClick={onBack} style={{
          all: 'unset', cursor: 'pointer',
          fontFamily: '"Zen Kurenaido", serif', fontSize: 14, color: paper.inkSoft,
        }}>← メモに戻る</button>

        <div style={{ marginTop: 10, fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 4 }}>
          WHO DID IT?
        </div>
        <Heading size={28} color={paper.red}>犯人は、この人だ！</Heading>

        <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginTop: 8, lineHeight: 1.6 }}>
          チャンスは 1回。<br/>
          カードを選んで「指名する」を押してね。
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
          {CASE.suspects.map((s, i) => (
            <div key={s.id} onClick={() => setPick(s.id)} style={{
              cursor: 'pointer',
              background: pick === s.id ? '#fff4d6' : '#fff8e8',
              border: `2px solid ${pick === s.id ? paper.red : paper.ink}`,
              borderRadius: 10, padding: '10px',
              boxShadow: pick === s.id ? `4px 4px 0 ${paper.red}` : `3px 3px 0 ${paper.ink}`,
              transform: `rotate(${[-1.2, 0.8, -0.6, 1.2][i]}deg) ${pick === s.id ? 'scale(1.03)' : ''}`,
              transition: 'transform 0.15s',
              position: 'relative',
            }}>
              {pick === s.id && (
                <div style={{
                  position: 'absolute', top: -14, right: -14,
                  width: 40, height: 40, borderRadius: 9999,
                  background: paper.red, color: '#fff8e8',
                  border: `2px solid ${paper.ink}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"Kaisei Decol", serif', fontSize: 18, fontWeight: 800,
                  transform: 'rotate(10deg)',
                  boxShadow: `2px 2px 0 ${paper.ink}`,
                }}>!!</div>
              )}
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Avatar kind={SUSPECT_KIND[s.id]} size={72} color={s.color}/>
              </div>
              <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 16, fontWeight: 700, textAlign: 'center', marginTop: 6 }}>{s.name}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <StampButton primary onClick={() => onAccuse(pick)} disabled={!pick} color={paper.red}>
            この人を指名する
          </StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

// ─────────── 結果画面 ───────────
function ResultScreen({ pickedId, onRestart }) {
  const picked = CASE.suspects.find(s => s.id === pickedId);
  const correct = pickedId === CASE.culprit;
  const culprit = CASE.suspects.find(s => s.id === CASE.culprit);

  return (
    <ScrollPage>
      <div style={{ padding: '8px 20px 120px' }}>
        {/* 正解 or 不正解 */}
        <div style={{ textAlign: 'center', marginTop: 6 }}>
          <div style={{
            display: 'inline-block',
            padding: '6px 22px',
            background: correct ? paper.green : paper.inkSoft,
            color: '#fff8e8',
            border: `2px solid ${paper.ink}`,
            borderRadius: 9999,
            fontFamily: '"Zen Kurenaido", serif', fontSize: 14, fontWeight: 700, letterSpacing: 4,
            transform: 'rotate(-1deg)',
            boxShadow: `3px 3px 0 ${paper.ink}`,
          }}>
            {correct ? 'CASE CLOSED' : 'TRY AGAIN'}
          </div>
          <div style={{
            marginTop: 14,
            fontFamily: '"Kaisei Decol", serif', fontSize: 32, fontWeight: 800,
            color: correct ? paper.green : paper.red,
            lineHeight: 1.2,
          }}>
            {correct ? '正解！' : 'ざんねん…'}
          </div>
          <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 13, color: paper.inkSoft, marginTop: 4 }}>
            あなたの指名: <b>{picked.name}</b>
          </div>
        </div>

        {/* 犯人の告白 */}
        <Paper style={{ marginTop: 22, transform: 'rotate(-0.5deg)' }} tint="#fff8e8" taped>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <AvatarSilhouette kind={SUSPECT_KIND[culprit.id]} size={80} color={culprit.color}/>
            <div>
              <div style={{ fontFamily: '"Zen Kurenaido", serif', fontSize: 12, color: paper.inkFaint, letterSpacing: 3 }}>
                THE CULPRIT
              </div>
              <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 22, fontWeight: 800, color: paper.ink }}>
                {CASE.conclusion.title}
              </div>
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(45,42,38,0.15)', margin: '10px 0' }}/>
          <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 15, color: paper.ink, lineHeight: 1.75 }}>
            {CASE.conclusion.why}
          </div>
        </Paper>

        {/* 解説ステップ */}
        <div style={{ marginTop: 22 }}>
          <Heading size={20}>名推理メモ</Heading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {CASE.deduction.map((d) => (
              <div key={d.step} style={{
                background: '#fff8e8',
                border: `1.5px solid ${paper.ink}`,
                borderRadius: 10, padding: '10px 12px',
                boxShadow: `2px 2px 0 ${paper.ink}`,
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                  <div style={{
                    fontFamily: '"Kaisei Decol", serif', fontSize: 13, fontWeight: 800,
                    color: '#fff8e8', background: paper.red,
                    borderRadius: 9999, padding: '2px 8px',
                    border: `1.5px solid ${paper.ink}`,
                  }}>#{d.step}</div>
                  <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, fontWeight: 700, color: paper.ink, lineHeight: 1.4 }}>
                    {d.headline}
                  </div>
                </div>
                <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 13, color: paper.inkSoft, lineHeight: 1.7, marginTop: 6 }}>
                  {d.body}
                </div>
              </div>
            ))}
          </div>
        </div>

        {!correct && (
          <Paper style={{ marginTop: 18, transform: 'rotate(0.3deg)' }} tint="#fce8d9">
            <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, fontWeight: 700, color: paper.red }}>
              {picked.name} が犯人ではない理由
            </div>
            <div style={{ fontFamily: '"Kaisei Decol", serif', fontSize: 14, color: paper.ink, lineHeight: 1.7, marginTop: 6 }}>
              {CASE.wrongHints[picked.id] || 'もう一度証言と証拠を見直してみよう。'}
            </div>
          </Paper>
        )}

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <StampButton primary onClick={onRestart} color={paper.blue}>もう一度 最初から</StampButton>
        </div>
      </div>
    </ScrollPage>
  );
}

// ─────────── 共通: スクロールページ（背景に紙テクスチャ） ───────────
function ScrollPage({ children }) {
  return (
    <div style={{
      minHeight: '100%',
      background: paper.bg,
      position: 'relative',
      paddingTop: 72, // ステータスバー＋Dynamic Island＋プログレス分の余白
    }}>
      <PaperTexture/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}

function PaperTexture() {
  return (
    <>
      {/* ざらっとしたテクスチャ */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(45,42,38,0.04) 1px, transparent 2px),
          radial-gradient(circle at 70% 60%, rgba(45,42,38,0.04) 1px, transparent 2px),
          radial-gradient(circle at 40% 80%, rgba(45,42,38,0.03) 1px, transparent 2px)`,
        backgroundSize: '12px 12px, 18px 18px, 22px 22px',
        mixBlendMode: 'multiply',
      }}/>
      {/* 罫線のうっすら */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(45,42,38,0.04) 31px, rgba(45,42,38,0.04) 32px)',
      }}/>
    </>
  );
}

Object.assign(window, {
  paper, Paper, Heading, StampButton,
  TitleScreen, BriefScreen, SuspectsScreen, TestimonyScreen,
  EvidenceScreen, EvidenceDetail, NotebookScreen,
  AccuseScreen, ResultScreen, ScrollPage, PaperTexture,
});
