// Slides for 自律走行ロボタクシー システム・アーキテクチャ deck
// Editorial dark aesthetic, academic Japanese, 1920×1080
// CRITICAL: no ad-hoc px — reference TYPE_SCALE & SPACING

const TYPE_SCALE = {
  hero: 96,
  title: 64,
  subtitle: 44,
  body: 34,
  small: 28,
  mono: 24,
};

const SPACING = {
  paddingTop: 100,
  paddingBottom: 80,
  paddingX: 120,
  titleGap: 52,
  itemGap: 28,
  sectionGap: 72,
};

const PALETTE = {
  bg: '#0a0a0a',
  ink: '#f2efe8',
  inkDim: 'rgba(242,239,232,0.62)',
  inkMute: 'rgba(242,239,232,0.34)',
  rule: 'rgba(242,239,232,0.18)',
  ruleSoft: 'rgba(242,239,232,0.08)',
  accent: 'oklch(0.78 0.04 220)',
  accentDim: 'oklch(0.78 0.04 220 / 0.32)',
  panel: '#131313',
  panelLine: 'rgba(242,239,232,0.12)',
  warn: 'oklch(0.78 0.04 60)',
};

const FONTS = {
  sans: '"Noto Sans JP", "Helvetica Neue", Helvetica, Arial, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
};

// Title variants — tweak exposes action-title alternatives
const TITLE_SETS = {
  topic: [
    '自律走行ロボタクシーのシステム・アーキテクチャ',
    '本発表の構成',
    '課題設定：都市交通とSAEレベル4',
    'システム全体構成',
    '知覚スタック：センサーフュージョン',
    '位置推定と高精度地図',
    '行動計画と車両制御',
    '車両プラットフォームと冗長設計',
    '遠隔監視とフリート運用',
    '安全論証とV&V',
    '今後の研究課題',
    '結論と謝辞',
  ],
  action: [
    '自律走行ロボタクシーのシステム・アーキテクチャ',
    '本発表の構成',
    '都市交通の課題は、レベル4の運用設計で解ける',
    '全体はモジュール化された五層で構成される',
    '知覚は異種センサーの融合によって頑健化する',
    '位置推定はHDマップと前処理済みLiDARで高精度化される',
    '計画と制御は階層分解によってリアルタイム性を担保する',
    '車両基盤は機能安全に基づき冗長化される',
    '遠隔監視はフリート全体の例外処理に寄与する',
    '安全論証はODD内のシナリオ網羅で成立する',
    '残る課題は長尾事象・汎用化・社会受容にある',
    '結論：モジュール統合とV&Vが実装の要である',
  ],
};

// ───────────────────────────────────────────────────────────────────────
// Shared atoms

const Frame = ({ children, style, pad = true, noPadBottom = false }) => (
  <div style={{
    width: '100%',
    height: '100%',
    background: PALETTE.bg,
    color: PALETTE.ink,
    fontFamily: FONTS.sans,
    padding: pad ? `${SPACING.paddingTop}px ${SPACING.paddingX}px ${noPadBottom ? 0 : SPACING.paddingBottom}px` : 0,
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    ...style,
  }}>{children}</div>
);

const SlideHeader = ({ index, total, section }) => (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    fontFamily: FONTS.mono,
    fontSize: TYPE_SCALE.small,
    color: PALETTE.inkMute,
    letterSpacing: '0.04em',
    marginBottom: SPACING.titleGap,
  }}>
    <span>{section}</span>
    <span>{String(index).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
  </div>
);

const Title = ({ children, size = TYPE_SCALE.title }) => (
  <h1 style={{
    fontSize: size,
    fontWeight: 500,
    lineHeight: 1.18,
    letterSpacing: '-0.005em',
    margin: 0,
    color: PALETTE.ink,
    textWrap: 'balance',
  }}>{children}</h1>
);

const Eyebrow = ({ children }) => (
  <div style={{
    fontFamily: FONTS.mono,
    fontSize: TYPE_SCALE.small,
    color: PALETTE.accent,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginBottom: SPACING.itemGap,
  }}>{children}</div>
);

const Rule = ({ soft = false, style }) => (
  <div style={{
    width: '100%',
    height: 1,
    background: soft ? PALETTE.ruleSoft : PALETTE.rule,
    ...style,
  }} />
);

const Placeholder = ({ label, height = 380, style }) => (
  <div style={{
    width: '100%',
    height,
    background: `repeating-linear-gradient(45deg, ${PALETTE.panel} 0 14px, #181818 14px 28px)`,
    border: `1px solid ${PALETTE.panelLine}`,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 24,
    boxSizing: 'border-box',
    fontFamily: FONTS.mono,
    fontSize: TYPE_SCALE.mono,
    color: PALETTE.inkDim,
    letterSpacing: '0.04em',
    ...style,
  }}>[ {label} ]</div>
);

const FigureTag = ({ children }) => (
  <div style={{
    fontFamily: FONTS.mono,
    fontSize: TYPE_SCALE.mono,
    color: PALETTE.inkMute,
    letterSpacing: '0.06em',
    marginTop: SPACING.itemGap,
  }}>{children}</div>
);

// ───────────────────────────────────────────────────────────────────────
// Slides

// 01 — Title
const SlideTitle = ({ titleSet }) => (
  <Frame style={{ padding: 0, justifyContent: 'space-between' }}>
    {/* Top row */}
    <div style={{
      padding: `${SPACING.paddingTop}px ${SPACING.paddingX}px 0`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    }}>
      <div style={{
        fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small,
        color: PALETTE.inkMute, letterSpacing: '0.08em',
      }}>
        札幌医療情報学会 &nbsp;/&nbsp; 技術セッション &nbsp;·&nbsp; 2026
      </div>
      <div style={{
        fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small,
        color: PALETTE.accent, letterSpacing: '0.18em', textTransform: 'uppercase',
      }}>
        Keynote · 01 / 12
      </div>
    </div>

    {/* Middle — title + subtitle, with figure mark on right */}
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr 280px',
      alignItems: 'center', gap: 60,
      padding: `0 ${SPACING.paddingX}px`,
    }}>
      <div>
        <Title size={TYPE_SCALE.title}>{titleSet[0]}</Title>
        <div style={{
          fontSize: TYPE_SCALE.body, color: PALETTE.inkDim,
          marginTop: SPACING.titleGap, lineHeight: 1.55, maxWidth: 1100,
        }}>
          都市環境における SAE レベル 4 無人運行を支える<br/>
          知覚・位置推定・計画・制御・運用の統合設計
        </div>
      </div>
      <svg viewBox="0 0 200 200" width="260" height="260" style={{ opacity: 0.9, justifySelf: 'end' }}>
        <circle cx="100" cy="100" r="92" fill="none" stroke={PALETTE.accent} strokeWidth="1.2"/>
        <circle cx="100" cy="100" r="62" fill="none" stroke={PALETTE.accent} strokeWidth="1.2" strokeDasharray="3 5"/>
        <circle cx="100" cy="100" r="32" fill="none" stroke={PALETTE.accent} strokeWidth="1.2"/>
        <circle cx="100" cy="100" r="4" fill={PALETTE.accent}/>
        <line x1="100" y1="8" x2="100" y2="192" stroke={PALETTE.accent} strokeWidth="0.6" opacity="0.35"/>
        <line x1="8" y1="100" x2="192" y2="100" stroke={PALETTE.accent} strokeWidth="0.6" opacity="0.35"/>
      </svg>
    </div>

    {/* Bottom meta */}
    <div style={{
      padding: `0 ${SPACING.paddingX}px ${SPACING.paddingBottom + 20}px`,
      display: 'flex', gap: 72,
      fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono,
      color: PALETTE.inkMute, letterSpacing: '0.06em',
      borderTop: `1px solid ${PALETTE.ruleSoft}`, paddingTop: 28,
      marginLeft: SPACING.paddingX, marginRight: SPACING.paddingX,
    }}>
      <span>Speaker &nbsp;·&nbsp; [ 氏名 ]</span>
      <span>Affiliation &nbsp;·&nbsp; [ 所属機関 ]</span>
      <span>Date &nbsp;·&nbsp; 2026.04.21</span>
    </div>
  </Frame>
);

// 02 — Agenda (2-column grid to fit 9 items without overflow)
const SlideAgenda = ({ titleSet }) => {
  const items = titleSet.slice(2, 11); // 3..11 (9 items, index 2..10 of 12)
  const mins = [1, 1, 2, 1, 1, 1, 1, 1, 1];
  return (
    <Frame>
      <SlideHeader index={2} total={12} section="AGENDA / 構成" />
      <Title>{titleSet[1]}</Title>
      <div style={{
        marginTop: SPACING.sectionGap,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        columnGap: 80,
        rowGap: 0,
      }}>
        {items.map((t, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '90px 1fr 90px',
            alignItems: 'baseline',
            gap: 24,
            padding: '22px 0',
            borderBottom: `1px solid ${PALETTE.ruleSoft}`,
          }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent, letterSpacing: '0.1em' }}>
              § {String(i+1).padStart(2,'0')}
            </span>
            <span style={{ fontSize: TYPE_SCALE.small, color: PALETTE.ink, lineHeight: 1.35 }}>
              {t}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono, color: PALETTE.inkMute, textAlign: 'right' }}>
              {`~${mins[i] || 1}m`}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
};

// 03 — Problem setting
const SlideProblem = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={3} total={12} section="§ 01  /  PROBLEM SETTING" />
    <Title>{titleSet[2]}</Title>

    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 48,
      marginTop: SPACING.sectionGap,
    }}>
      {[
        { k: 'SAE Level', v: '4', sub: '限定領域における完全無人運行' },
        { k: 'Operational\nDesign Domain', v: 'ODD', sub: '地理・時間・気象・速度による明示的境界' },
        { k: 'Edge Cases', v: '長尾', sub: '頻度は稀だが安全上重大な事象' },
      ].map((c, i) => (
        <div key={i} style={{
          borderTop: `1px solid ${PALETTE.rule}`,
          paddingTop: SPACING.itemGap,
          display: 'flex', flexDirection: 'column', gap: SPACING.itemGap,
        }}>
          <div style={{
            fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small,
            color: PALETTE.inkMute, letterSpacing: '0.08em', whiteSpace: 'pre-line',
          }}>{c.k}</div>
          <div style={{ fontSize: 120, fontWeight: 300, lineHeight: 1, color: PALETTE.ink, letterSpacing: '-0.02em' }}>
            {c.v}
          </div>
          <div style={{ fontSize: TYPE_SCALE.body, color: PALETTE.inkDim, lineHeight: 1.5 }}>
            {c.sub}
          </div>
        </div>
      ))}
    </div>

    <FigureTag>Fig. 01 — 研究対象の三つの定義軸 &nbsp;·&nbsp; 図表は発表者作成（illustrative）</FigureTag>
  </Frame>
);

// 04 — System overview (layered diagram)
const SlideSystemOverview = ({ titleSet }) => {
  const layers = [
    { id: 'L5', name: '運用層',   en: 'Fleet Ops & Teleassist', items: ['配車', '遠隔支援', 'OTA'] },
    { id: 'L4', name: '計画層',   en: 'Planning & Control',     items: ['行動判断', '軌道生成', 'MPC制御'] },
    { id: 'L3', name: '世界モデル', en: 'World Model',             items: ['物体追跡', '予測', '地図照合'] },
    { id: 'L2', name: '知覚層',   en: 'Perception',              items: ['LiDAR', 'Camera', 'Radar'] },
    { id: 'L1', name: '車両層',   en: 'Vehicle Platform',        items: ['冗長駆動', '冗長操舵', '電源系'] },
  ];
  return (
    <Frame>
      <SlideHeader index={4} total={12} section="§ 02  /  SYSTEM OVERVIEW" />
      <Title>{titleSet[3]}</Title>

      <div style={{ marginTop: SPACING.sectionGap, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {layers.map((L, i) => (
          <div key={L.id} style={{
            display: 'grid',
            gridTemplateColumns: '140px 360px 1fr',
            alignItems: 'center',
            padding: '22px 28px',
            background: PALETTE.panel,
            border: `1px solid ${PALETTE.panelLine}`,
            borderLeft: `3px solid ${i === 2 ? PALETTE.accent : PALETTE.rule}`,
          }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent, letterSpacing: '0.08em' }}>
              {L.id}
            </span>
            <div>
              <div style={{ fontSize: TYPE_SCALE.body, color: PALETTE.ink, lineHeight: 1.2 }}>{L.name}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono, color: PALETTE.inkMute, marginTop: 4 }}>{L.en}</div>
            </div>
            <div style={{ display: 'flex', gap: 36, justifyContent: 'flex-end' }}>
              {L.items.map((it, j) => (
                <span key={j} style={{
                  fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono,
                  color: PALETTE.inkDim, letterSpacing: '0.04em',
                  padding: '8px 14px', border: `1px solid ${PALETTE.ruleSoft}`,
                }}>{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <FigureTag>Fig. 02 — 五層モジュール構成（上位ほど抽象度が高い）</FigureTag>
    </Frame>
  );
};

// 05 — Perception / sensor fusion
const SlidePerception = ({ titleSet }) => {
  const sensors = [
    { k: 'LiDAR',  n: '×4', sub: '点群・形状', strength: '距離精度', weakness: '悪天候減衰' },
    { k: 'Camera', n: '×8', sub: '色・意味',   strength: '分類能力', weakness: '照度依存' },
    { k: 'Radar',  n: '×6', sub: '速度・距離', strength: '全天候性', weakness: '分解能' },
    { k: 'IMU',    n: '×2', sub: '姿勢',       strength: '高周期',   weakness: 'ドリフト' },
  ];
  return (
    <Frame>
      <SlideHeader index={5} total={12} section="§ 03  /  PERCEPTION" />
      <Title>{titleSet[4]}</Title>

      <div style={{
        marginTop: SPACING.sectionGap,
        display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 80,
      }}>
        {/* Left: sensor table */}
        <div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.6fr 1fr 1fr 1fr',
            fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono,
            color: PALETTE.inkMute, letterSpacing: '0.08em',
            paddingBottom: 14, borderBottom: `1px solid ${PALETTE.rule}`,
          }}>
            <span>SENSOR</span><span>N</span><span>MODALITY</span><span>STRENGTH</span><span>WEAKNESS</span>
          </div>
          {sensors.map((s, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.6fr 1fr 1fr 1fr',
              fontSize: TYPE_SCALE.small, color: PALETTE.ink,
              padding: '22px 0', borderBottom: `1px solid ${PALETTE.ruleSoft}`,
              alignItems: 'baseline',
            }}>
              <span style={{ fontWeight: 500 }}>{s.k}</span>
              <span style={{ fontFamily: FONTS.mono, color: PALETTE.inkDim }}>{s.n}</span>
              <span style={{ color: PALETTE.inkDim }}>{s.sub}</span>
              <span style={{ color: PALETTE.ink }}>{s.strength}</span>
              <span style={{ color: PALETTE.inkDim }}>{s.weakness}</span>
            </div>
          ))}
          <div style={{
            marginTop: SPACING.itemGap, fontSize: TYPE_SCALE.small,
            color: PALETTE.inkDim, lineHeight: 1.55,
          }}>
            相補的センサーを <span style={{ color: PALETTE.accent }}>時刻同期</span> のもとで融合し、<br/>
            単一モダリティ故障に対する頑健性を確保する。
          </div>
        </div>

        {/* Right: fusion diagram */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Placeholder label="sensor-fusion pipeline diagram" height={440} />
          <FigureTag>Fig. 03 — 早期融合 × 遅延融合のハイブリッド構成</FigureTag>
        </div>
      </div>
    </Frame>
  );
};

// 06 — Localization & HD map
const SlideLocalization = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={6} total={12} section="§ 04  /  LOCALIZATION" />
    <Title>{titleSet[5]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap,
      display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36,
    }}>
      {[
        { step: '01', head: 'GNSS + IMU', body: '粗位置と姿勢を高周期で取得。都市キャニオンではマルチパス誤差を許容する。', metric: '~1 m' },
        { step: '02', head: 'LiDARマップ照合', body: '事前構築された点群マップとの ICP 照合で横方向誤差を抑制する。', metric: '~10 cm' },
        { step: '03', head: 'セマンティック照合', body: '車線・標識・信号をHDマップの意味要素と対応付ける。', metric: 'Lane-level' },
      ].map((c, i) => (
        <div key={i} style={{
          border: `1px solid ${PALETTE.panelLine}`,
          background: PALETTE.panel,
          padding: 40,
          display: 'flex', flexDirection: 'column', gap: 24,
          minHeight: 380,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent, letterSpacing: '0.12em' }}>
              STEP {c.step}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono, color: PALETTE.inkMute }}>
              {c.metric}
            </span>
          </div>
          <div style={{ fontSize: TYPE_SCALE.subtitle, fontWeight: 500, lineHeight: 1.2, color: PALETTE.ink }}>
            {c.head}
          </div>
          <div style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, lineHeight: 1.6 }}>
            {c.body}
          </div>
        </div>
      ))}
    </div>

    <FigureTag>Fig. 04 — 三段階統合による自己位置推定（数値は例示値）</FigureTag>
  </Frame>
);

// 07 — Planning & Control
const SlidePlanning = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={7} total={12} section="§ 05  /  PLANNING & CONTROL" />
    <Title>{titleSet[6]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap,
      display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, flex: 1,
    }}>
      <div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { t: 'Mission Planner',  hz: '0.1 Hz', d: '経路計画・配車判断' },
            { t: 'Behavior Planner', hz: '10 Hz',  d: '合流・停止・譲合' },
            { t: 'Motion Planner',   hz: '20 Hz',  d: '軌道サンプリング' },
            { t: 'MPC Controller',   hz: '100 Hz', d: '操舵・加減速' },
            { t: 'Actuator Driver',  hz: '1 kHz',  d: '低レベル制御' },
          ].map((L, i, arr) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1.3fr 0.6fr 1.2fr',
              alignItems: 'center',
              padding: '26px 0',
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${PALETTE.ruleSoft}`,
            }}>
              <span style={{ fontSize: TYPE_SCALE.body, color: PALETTE.ink }}>{L.t}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent, letterSpacing: '0.06em' }}>
                {L.hz}
              </span>
              <span style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim }}>{L.d}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Placeholder label="trajectory sampling / MPC schematic" height={460} />
        <FigureTag>Fig. 05 — 階層分解により周期性・判断性・俊敏性を分離</FigureTag>
      </div>
    </div>
  </Frame>
);

// 08 — Vehicle platform & redundancy
const SlideRedundancy = ({ titleSet }) => {
  const systems = [
    { sys: '制動',       prim: '電動ブースタ',     red: '第二油圧系',   iso: 'ISO 26262 ASIL-D' },
    { sys: '操舵',       prim: 'EPS 一次',         red: 'EPS 二次巻線', iso: 'ASIL-D' },
    { sys: '電源',       prim: '高圧バッテリ',     red: '低圧バックアップ', iso: 'ASIL-D' },
    { sys: '演算ユニット', prim: 'Compute-A',        red: 'Compute-B',    iso: 'ASIL-D / Lockstep' },
    { sys: '通信',       prim: 'LTE/5G',           red: '衛星 + V2N',   iso: 'ASIL-B' },
  ];
  return (
    <Frame>
      <SlideHeader index={8} total={12} section="§ 06  /  VEHICLE PLATFORM" />
      <Title>{titleSet[7]}</Title>

      <div style={{ marginTop: SPACING.sectionGap }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr 1.3fr 1.3fr',
          fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono,
          color: PALETTE.inkMute, letterSpacing: '0.08em',
          paddingBottom: 16, borderBottom: `1px solid ${PALETTE.rule}`,
        }}>
          <span>SUBSYSTEM</span><span>PRIMARY</span><span>REDUNDANT</span><span>FUNCTIONAL SAFETY</span>
        </div>
        {systems.map((s, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr 1.3fr 1.3fr',
            fontSize: TYPE_SCALE.body, color: PALETTE.ink,
            padding: '28px 0', borderBottom: `1px solid ${PALETTE.ruleSoft}`,
            alignItems: 'baseline',
          }}>
            <span style={{ fontWeight: 500 }}>{s.sys}</span>
            <span style={{ color: PALETTE.inkDim }}>{s.prim}</span>
            <span style={{ color: PALETTE.ink }}>{s.red}</span>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent }}>
              {s.iso}
            </span>
          </div>
        ))}
      </div>

      <FigureTag>Tab. 01 — 主要系の冗長構成（ISO 26262 / SOTIF 準拠の設計例）</FigureTag>
    </Frame>
  );
};

// 09 — Remote assist & fleet ops
const SlideRemote = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={9} total={12} section="§ 07  /  REMOTE & FLEET" />
    <Title>{titleSet[8]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap,
      display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 72, flex: 1,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Placeholder label="teleassist console — placeholder screenshot" height={420} />
        <FigureTag>Fig. 06 — 遠隔監視コンソール（モックアップ）</FigureTag>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.itemGap }}>
        <Eyebrow>Operating Principles</Eyebrow>
        {[
          { n: '01', t: '関与レベルは段階的に設計される', d: '助言 → 経路承認 → 低速遠隔操作' },
          { n: '02', t: '遅延はローカル・フォールバックで吸収する', d: '通信断絶時は車両側で最小危険状態に遷移' },
          { n: '03', t: 'オペレーターは複数車両を担当する', d: '1 : N 監視を前提とした例外時集中' },
        ].map((r, i) => (
          <div key={i} style={{
            display: 'grid',
            gridTemplateColumns: '72px 1fr',
            gap: 20,
            paddingBottom: 22,
            borderBottom: `1px solid ${PALETTE.ruleSoft}`,
          }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.accent, letterSpacing: '0.08em' }}>
              {r.n}
            </span>
            <div>
              <div style={{ fontSize: TYPE_SCALE.body, color: PALETTE.ink, lineHeight: 1.35 }}>{r.t}</div>
              <div style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, marginTop: 10, lineHeight: 1.5 }}>{r.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

// 10 — Safety case & V&V
const SlideSafety = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={10} total={12} section="§ 08  /  SAFETY CASE" />
    <Title>{titleSet[9]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap, display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr', gap: 36,
    }}>
      {[
        { k: 'シミュレーション', n: '10⁶', u: 'scenarios', d: '合成データを含む網羅的探索。長尾事象の密度を高める。' },
        { k: 'クローズドコース', n: '10³', u: 'trials',    d: 'シナリオベースの再現可能な検証。回帰確認。' },
        { k: '実路走行',        n: '10⁷', u: 'km (cum.)', d: 'ODD 内で段階的に拡張。インシデント逆伝播。' },
      ].map((c, i) => (
        <div key={i} style={{
          background: PALETTE.panel,
          border: `1px solid ${PALETTE.panelLine}`,
          padding: 44,
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          minHeight: 420,
        }}>
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.inkMute, letterSpacing: '0.1em' }}>
              LAYER · {String(i+1).padStart(2,'0')}
            </div>
            <div style={{ fontSize: TYPE_SCALE.subtitle, fontWeight: 500, color: PALETTE.ink, marginTop: 20 }}>
              {c.k}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={{ fontSize: 110, lineHeight: 1, fontWeight: 300, color: PALETTE.accent, letterSpacing: '-0.02em' }}>
              {c.n}
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono, color: PALETTE.inkMute }}>
              {c.u}
            </span>
          </div>
          <div style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, lineHeight: 1.55 }}>
            {c.d}
          </div>
        </div>
      ))}
    </div>

    <FigureTag>Fig. 07 — 三層 V&V のカバレッジ（数値は例示／illustrative figures）</FigureTag>
  </Frame>
);

// 11 — Open problems
const SlideOpen = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={11} total={12} section="§ 09  /  OPEN PROBLEMS" />
    <Title>{titleSet[10]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap, display: 'flex', flexDirection: 'column',
      gap: 0, flex: 1,
    }}>
      {[
        { q: 'Q1', t: '長尾事象への被覆をどう形式化するか', d: '統計的保証とケース列挙の両立。残余リスクの定量化。' },
        { q: 'Q2', t: 'ODD 拡張時の転移をどう担保するか',   d: '都市間・気候帯間のドメインシフト。再 V&V の経済性。' },
        { q: 'Q3', t: '学習ベース構成要素の説明責任',       d: 'ブラックボックス依存と監査可能性のトレードオフ。' },
        { q: 'Q4', t: '社会受容・倫理・事故責任の設計',     d: '利用者・歩行者・運用者の三者間における期待の整合。' },
      ].map((r, i, arr) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: '100px 1fr 1.3fr',
          gap: 40,
          padding: '28px 0',
          borderBottom: i === arr.length - 1 ? `1px solid ${PALETTE.ruleSoft}` : `1px solid ${PALETTE.ruleSoft}`,
          alignItems: 'baseline',
        }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.subtitle, color: PALETTE.accent, letterSpacing: '0.04em' }}>
            {r.q}
          </span>
          <span style={{ fontSize: TYPE_SCALE.body, color: PALETTE.ink, lineHeight: 1.35 }}>
            {r.t}
          </span>
          <span style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, lineHeight: 1.6 }}>
            {r.d}
          </span>
        </div>
      ))}
    </div>
  </Frame>
);

// 12 — Conclusion
const SlideConclusion = ({ titleSet }) => (
  <Frame>
    <SlideHeader index={12} total={12} section="§ 10  /  CONCLUSION" />
    <Title>{titleSet[11]}</Title>

    <div style={{
      marginTop: SPACING.sectionGap, display: 'grid',
      gridTemplateColumns: '1.3fr 1fr', gap: 100, flex: 1,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.itemGap + 8 }}>
        <Eyebrow>Summary</Eyebrow>
        <div style={{ fontSize: TYPE_SCALE.subtitle, color: PALETTE.ink, lineHeight: 1.35, fontWeight: 400 }}>
          ロボタクシーは、単一の技術ではなく、<br/>
          <span style={{ color: PALETTE.accent }}>知覚・計画・車両・運用・V&V</span> を統合した<br/>
          システム工学の産物である。
        </div>
        <div style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, lineHeight: 1.6, marginTop: 12 }}>
          医療情報学における分散センサー統合・遠隔支援・安全論証の方法論は、<br/>
          本分野の設計と相互に参照可能である。
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: SPACING.itemGap }}>
        <Rule />
        <div style={{ fontFamily: FONTS.mono, fontSize: TYPE_SCALE.mono, color: PALETTE.inkMute, letterSpacing: '0.08em' }}>
          ACKNOWLEDGEMENTS
        </div>
        <div style={{ fontSize: TYPE_SCALE.small, color: PALETTE.inkDim, lineHeight: 1.6 }}>
          本発表は札幌医療情報学会 技術セッションに際して作成された。<br/>
          図表は発表者作成（illustrative）。ご清聴に感謝いたします。
        </div>
        <Rule />
        <div style={{
          fontFamily: FONTS.mono, fontSize: TYPE_SCALE.small, color: PALETTE.ink,
          letterSpacing: '0.06em', marginTop: 12,
        }}>
          [ 連絡先 / contact@example.ac.jp ]
        </div>
      </div>
    </div>
  </Frame>
);

// ───────────────────────────────────────────────────────────────────────
// Export all

Object.assign(window, {
  TYPE_SCALE, SPACING, PALETTE, FONTS, TITLE_SETS,
  SlideTitle, SlideAgenda, SlideProblem, SlideSystemOverview,
  SlidePerception, SlideLocalization, SlidePlanning, SlideRedundancy,
  SlideRemote, SlideSafety, SlideOpen, SlideConclusion,
});
