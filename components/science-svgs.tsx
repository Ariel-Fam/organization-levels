import * as React from "react"

type SVGProps = {
  className?: string
  accent?: string
  title?: string
  style?: React.CSSProperties
}

type LevelIconType =
  | "particles"
  | "atom"
  | "molecule"
  | "biomolecule"
  | "cell"
  | "tissue"
  | "organ"
  | "system"
  | "human"

type LevelIconProps = SVGProps & {
  type: LevelIconType
}

export const colors = {
  text: "var(--app-text)",
  secondary: "var(--app-text-secondary)",
  muted: "var(--app-text-muted)",
  border: "var(--app-border)",
  soft: "var(--app-bg-muted)",
  blue: "#2563EB",
  teal: "#0F766E",
  violet: "#7C3AED",
  amber: "#D97706",
  rose: "#E11D48",
  slate: "#334155",
}

function SvgLabel({
  x,
  y,
  children,
  fill = colors.muted,
  size = 12,
}: {
  x: number
  y: number
  children: React.ReactNode
  fill?: string
  size?: number
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size}
      fontWeight="600"
      fontFamily="Inter, system-ui, sans-serif"
      letterSpacing="0.02em"
    >
      {children}
    </text>
  )
}

function Panel({
  x,
  y,
  width,
  height,
  label,
  accent = colors.blue,
}: {
  x: number
  y: number
  width: number
  height: number
  label: string
  accent?: string
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="18"
        fill="#FFFFFF"
        stroke={colors.border}
        strokeWidth="2"
      />
      <circle cx={x + 22} cy={y + 22} r="5" fill={accent} />
      <SvgLabel x={x + 36} y={y + 27} fill={colors.text} size={11}>
        {label}
      </SvgLabel>
    </>
  )
}

export function HeroMatterToLifeSVG({
  className,
  accent = colors.blue,
  title: titleText = "Matter transforming into human life",
  style,
}: SVGProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 680 540"
      role="img"
      aria-label={titleText}
      fill="none"
    >
      <title>{titleText}</title>

      <rect
        x="20"
        y="20"
        width="640"
        height="500"
        rx="36"
        fill="#FFFFFF"
        stroke={colors.border}
        strokeWidth="2"
      />

      <g opacity="0.45">
        {Array.from({ length: 9 }).map((_, row) =>
          Array.from({ length: 11 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={80 + col * 52}
              cy={70 + row * 48}
              r="1.7"
              fill={colors.border}
            />
          ))
        )}
      </g>

      <path
        className="svg-path hero-svg-layer"
        d="M110 95 C180 130, 150 190, 225 215 C310 245, 250 320, 345 350 C445 385, 410 440, 545 455"
        fill="none"
        stroke={colors.slate}
        strokeWidth="2"
        strokeDasharray="7 9"
        strokeLinecap="round"
      />

      <g className="hero-svg-layer">
        <SvgLabel x={70} y={62} fill={colors.text}>
          Particles
        </SvgLabel>
        <circle className="svg-node" cx="85" cy="96" r="7" fill={accent} />
        <circle className="svg-node" cx="116" cy="75" r="5" fill={colors.teal} />
        <circle className="svg-node" cx="136" cy="110" r="6" fill={colors.violet} />
        <circle className="svg-node" cx="103" cy="127" r="4" fill={colors.amber} />
        <path
          className="svg-path"
          d="M85 96 L116 75 L136 110 L103 127 Z"
          fill="none"
          stroke={colors.border}
          strokeWidth="2"
        />
      </g>

      <g className="hero-svg-layer">
        <SvgLabel x={248} y={96} fill={colors.text}>
          Atom
        </SvgLabel>
        <ellipse cx="280" cy="145" rx="70" ry="24" fill="none" stroke={colors.blue} strokeWidth="2" />
        <ellipse cx="280" cy="145" rx="70" ry="24" fill="none" stroke={colors.teal} strokeWidth="2" transform="rotate(60 280 145)" />
        <ellipse cx="280" cy="145" rx="70" ry="24" fill="none" stroke={colors.violet} strokeWidth="2" transform="rotate(-60 280 145)" />
        <circle cx="280" cy="145" r="20" fill={colors.soft} stroke={colors.text} strokeWidth="2" />
        <circle cx="271" cy="140" r="6" fill={colors.blue} />
        <circle cx="288" cy="149" r="6" fill={colors.rose} />
        <circle cx="340" cy="145" r="6" fill={colors.blue} />
        <circle cx="245" cy="94" r="5" fill={colors.teal} />
        <circle cx="245" cy="196" r="5" fill={colors.violet} />
      </g>

      <g className="hero-svg-layer">
        <SvgLabel x={95} y={275} fill={colors.text}>
          Molecules
        </SvgLabel>
        <line x1="95" y1="320" x2="150" y2="290" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
        <line x1="150" y1="290" x2="210" y2="322" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
        <line x1="150" y1="290" x2="150" y2="360" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
        <circle cx="95" cy="320" r="24" fill="#FFFFFF" stroke={colors.blue} strokeWidth="3" />
        <circle cx="150" cy="290" r="28" fill="#FFFFFF" stroke={colors.teal} strokeWidth="3" />
        <circle cx="210" cy="322" r="22" fill="#FFFFFF" stroke={colors.violet} strokeWidth="3" />
        <circle cx="150" cy="360" r="20" fill="#FFFFFF" stroke={colors.amber} strokeWidth="3" />
      </g>

      <g className="hero-svg-layer">
        <SvgLabel x={355} y={255} fill={colors.text}>
          DNA
        </SvgLabel>
        <path d="M390 280 C440 305, 440 350, 390 375" fill="none" stroke={colors.blue} strokeWidth="3" strokeLinecap="round" />
        <path d="M465 280 C415 305, 415 350, 465 375" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={398 + i * 14} y1={288 + i * 20} x2={458 - i * 14} y2={288 + i * 20} stroke={colors.teal} strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>

      <g className="hero-svg-layer">
        <SvgLabel x={100} y={430} fill={colors.text}>
          Cell
        </SvgLabel>
        <path d="M130 445 C128 405, 175 385, 215 407 C255 430, 240 480, 198 494 C158 508, 132 485, 130 445 Z" fill="#FFFFFF" stroke={colors.teal} strokeWidth="3" />
        <circle cx="190" cy="445" r="24" fill={colors.soft} stroke={colors.violet} strokeWidth="2" />
        <ellipse cx="155" cy="435" rx="13" ry="7" fill="none" stroke={colors.amber} strokeWidth="2" />
        <ellipse cx="222" cy="459" rx="14" ry="7" fill="none" stroke={colors.blue} strokeWidth="2" />
        <circle cx="165" cy="474" r="4" fill={colors.rose} />
        <circle cx="205" cy="415" r="4" fill={colors.blue} />
      </g>

      <g className="hero-svg-layer">
        <SvgLabel x={500} y={315} fill={colors.text}>
          Human
        </SvgLabel>
        <circle cx="545" cy="350" r="24" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" />
        <path d="M545 374 C512 390, 500 427, 500 475 L590 475 C590 427, 578 390, 545 374 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="530" cy="410" r="5" fill={colors.blue} />
        <circle cx="560" cy="410" r="5" fill={colors.teal} />
        <circle cx="545" cy="440" r="5" fill={colors.violet} />
        <line x1="530" y1="410" x2="545" y2="440" stroke={colors.border} strokeWidth="2" />
        <line x1="560" y1="410" x2="545" y2="440" stroke={colors.border} strokeWidth="2" />
      </g>
    </svg>
  )
}

export function LevelIcon({
  type,
  className,
  accent = colors.blue,
  title: titleText = "Level icon",
  style,
}: LevelIconProps) {
  const common = {
    fill: "none",
    stroke: accent,
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  }

  return (
    <svg className={className} style={style} viewBox="0 0 80 80" role="img" aria-label={`${titleText}: ${type}`} fill="none">
      <title>{`${titleText}: ${type}`}</title>

      {type === "particles" && (
        <>
          <circle cx="24" cy="28" r="7" fill={accent} />
          <circle cx="48" cy="20" r="5" fill={colors.teal} />
          <circle cx="56" cy="48" r="8" fill={colors.violet} />
          <circle cx="28" cy="54" r="5" fill={colors.amber} />
          <path d="M24 28 L48 20 L56 48 L28 54 Z" {...common} stroke={colors.border} />
        </>
      )}

      {type === "atom" && (
        <>
          <ellipse cx="40" cy="40" rx="28" ry="10" {...common} />
          <ellipse cx="40" cy="40" rx="28" ry="10" {...common} transform="rotate(60 40 40)" />
          <ellipse cx="40" cy="40" rx="28" ry="10" {...common} transform="rotate(-60 40 40)" />
          <circle cx="40" cy="40" r="8" fill={accent} />
          <circle cx="68" cy="40" r="4" fill={colors.teal} />
        </>
      )}

      {type === "molecule" && (
        <>
          <line x1="24" y1="40" x2="40" y2="26" {...common} />
          <line x1="40" y1="26" x2="58" y2="42" {...common} />
          <line x1="40" y1="26" x2="42" y2="58" {...common} />
          <circle cx="24" cy="40" r="10" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="40" cy="26" r="11" fill="#FFFFFF" stroke={colors.teal} strokeWidth="2" />
          <circle cx="58" cy="42" r="9" fill="#FFFFFF" stroke={colors.violet} strokeWidth="2" />
          <circle cx="42" cy="58" r="8" fill="#FFFFFF" stroke={colors.amber} strokeWidth="2" />
        </>
      )}

      {type === "biomolecule" && (
        <>
          <path d="M28 16 C52 28, 52 52, 28 64" {...common} />
          <path d="M52 16 C28 28, 28 52, 52 64" {...common} stroke={colors.violet} />
          <line x1="32" y1="24" x2="48" y2="24" stroke={colors.teal} strokeWidth="2" />
          <line x1="28" y1="40" x2="52" y2="40" stroke={colors.teal} strokeWidth="2" />
          <line x1="32" y1="56" x2="48" y2="56" stroke={colors.teal} strokeWidth="2" />
        </>
      )}

      {type === "cell" && (
        <>
          <path d="M18 42 C15 25, 32 15, 48 19 C67 23, 68 50, 53 61 C36 73, 21 60, 18 42 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
          <circle cx="44" cy="40" r="12" fill={colors.soft} stroke={colors.violet} strokeWidth="2" />
          <circle cx="28" cy="47" r="3" fill={colors.teal} />
          <circle cx="55" cy="52" r="3" fill={colors.amber} />
        </>
      )}

      {type === "tissue" && (
        <>
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={18 + col * 15}
                y={20 + row * 13}
                width="13"
                height="11"
                rx="3"
                fill="#FFFFFF"
                stroke={row === 1 ? colors.teal : accent}
                strokeWidth="1.7"
              />
            ))
          )}
        </>
      )}

      {type === "organ" && (
        <>
          <path
            d="M40 63 C23 50, 17 39, 21 28 C24 19, 36 19, 40 29 C44 19, 56 19, 59 28 C63 39, 57 50, 40 63 Z"
            fill="#FFFFFF"
            stroke={colors.rose}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "system" && (
        <>
          <circle cx="40" cy="18" r="10" fill="#FFFFFF" stroke={colors.text} strokeWidth="2" />
          <path d="M28 31 C22 39, 22 55, 28 66 L52 66 C58 55, 58 39, 52 31 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="2" />
          <path d="M40 30 C38 42, 31 48, 31 62" {...common} stroke={colors.rose} />
          <path d="M40 30 C45 42, 51 48, 50 62" {...common} stroke={colors.blue} />
          <circle cx="40" cy="43" r="5" fill={colors.rose} />
        </>
      )}

      {type === "human" && (
        <>
          <circle cx="40" cy="18" r="10" fill="#FFFFFF" stroke={colors.text} strokeWidth="2" />
          <path d="M40 30 C27 36, 23 49, 23 67 L57 67 C57 49, 53 36, 40 30 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="2" />
          <circle cx="34" cy="43" r="3" fill={accent} />
          <circle cx="46" cy="43" r="3" fill={colors.teal} />
          <circle cx="40" cy="56" r="3" fill={colors.violet} />
          <line x1="34" y1="43" x2="40" y2="56" stroke={colors.border} strokeWidth="1.5" />
          <line x1="46" y1="43" x2="40" y2="56" stroke={colors.border} strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}

export function FundamentalParticlesSVG({
  className,
  accent = colors.blue,
  title: titleText = "Fundamental particles grouped into quarks, leptons, and bosons",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <Panel x={60} y={80} width={150} height={235} label="Quarks" accent={accent} />
      <Panel x={245} y={80} width={150} height={235} label="Leptons" accent={colors.teal} />
      <Panel x={430} y={80} width={150} height={235} label="Bosons" accent={colors.violet} />

      <g className="svg-node">
        {([[95, 145], [145, 130], [170, 175], [110, 205], [155, 240], [95, 270]] as [number, number][]).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 9 : 7} fill={accent} opacity={0.9} />
        ))}
        <path className="svg-path" d="M95 145 L145 130 L170 175 L110 205 L155 240 L95 270" fill="none" stroke={colors.border} strokeWidth="2" strokeDasharray="5 7" />
      </g>

      <g className="svg-node">
        {([[280, 150], [330, 140], [355, 195], [300, 230], [345, 270]] as [number, number][]).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 0 ? 10 : 7} fill={colors.teal} opacity={0.9} />
        ))}
        <path className="svg-path" d="M280 150 C310 120, 345 150, 355 195 C360 230, 325 250, 345 270" fill="none" stroke={colors.border} strokeWidth="2" strokeDasharray="5 7" />
      </g>

      <g className="svg-node">
        {([[470, 145], [525, 145], [555, 205], [500, 240], [455, 270]] as [number, number][]).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i === 2 ? 11 : 8} fill={colors.violet} opacity={0.9} />
        ))}
        <path className="svg-path" d="M470 145 L525 145 L555 205 L500 240 L455 270" fill="none" stroke={colors.border} strokeWidth="2" strokeDasharray="5 7" />
      </g>

      <path className="svg-path" d="M210 185 C230 150, 255 150, 275 175" fill="none" stroke={colors.amber} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 8" />
      <path className="svg-path" d="M395 185 C415 150, 440 150, 460 175" fill="none" stroke={colors.amber} strokeWidth="2" strokeLinecap="round" strokeDasharray="6 8" />
      <circle cx="235" cy="154" r="4" fill={colors.amber} />
      <circle cx="418" cy="154" r="4" fill={colors.amber} />

      <SvgLabel x={87} y={348} fill={colors.muted}>matter particles</SvgLabel>
      <SvgLabel x={267} y={348} fill={colors.muted}>electron family</SvgLabel>
      <SvgLabel x={452} y={348} fill={colors.muted}>force carriers</SvgLabel>
    </svg>
  )
}

export function AtomSVG({
  className,
  accent = colors.blue,
  title: titleText = "Atom diagram with nucleus and orbiting electrons",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <g transform="translate(320 210)">
        <ellipse className="svg-path" cx="0" cy="0" rx="190" ry="62" fill="none" stroke={accent} strokeWidth="2.5" />
        <ellipse className="svg-path" cx="0" cy="0" rx="190" ry="62" fill="none" stroke={colors.teal} strokeWidth="2.5" transform="rotate(60)" />
        <ellipse className="svg-path" cx="0" cy="0" rx="190" ry="62" fill="none" stroke={colors.violet} strokeWidth="2.5" transform="rotate(-60)" />

        <circle cx="0" cy="0" r="52" fill={colors.soft} stroke={colors.text} strokeWidth="2.5" />
        <circle cx="-18" cy="-10" r="13" fill={accent} />
        <circle cx="14" cy="-16" r="13" fill={colors.rose} />
        <circle cx="20" cy="16" r="13" fill={colors.teal} />
        <circle cx="-14" cy="18" r="13" fill={colors.amber} />
        <circle cx="0" cy="0" r="10" fill={colors.violet} />

        <circle className="svg-node" cx="190" cy="0" r="9" fill={accent} />
        <circle className="svg-node" cx="-95" cy="-164" r="9" fill={colors.teal} />
        <circle className="svg-node" cx="-95" cy="164" r="9" fill={colors.violet} />
      </g>

      <line x1="344" y1="182" x2="465" y2="110" stroke={colors.border} strokeWidth="2" />
      <SvgLabel x={473} y={113} fill={colors.text}>proton</SvgLabel>

      <line x1="338" y1="229" x2="475" y2="292" stroke={colors.border} strokeWidth="2" />
      <SvgLabel x={483} y={297} fill={colors.text}>neutron</SvgLabel>

      <line x1="510" y1="210" x2="562" y2="195" stroke={colors.border} strokeWidth="2" />
      <SvgLabel x={568} y={199} fill={colors.text}>electron</SvgLabel>
    </svg>
  )
}

export function MoleculeBondsSVG({
  className,
  accent = colors.blue,
  title: titleText = "Molecule diagram showing covalent, ionic, and metallic bonds",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <Panel x={55} y={75} width={160} height={250} label="Covalent" accent={accent} />
      <Panel x={240} y={75} width={160} height={250} label="Ionic" accent={colors.teal} />
      <Panel x={425} y={75} width={160} height={250} label="Metallic" accent={colors.amber} />

      <circle cx="105" cy="195" r="34" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
      <circle cx="165" cy="195" r="34" fill="#FFFFFF" stroke={colors.violet} strokeWidth="3" />
      <circle cx="127" cy="195" r="5" fill={colors.text} />
      <circle cx="143" cy="195" r="5" fill={colors.text} />
      <line className="svg-path" x1="105" y1="195" x2="165" y2="195" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
      <SvgLabel x={86} y={270} fill={colors.muted} size={11}>shared electrons</SvgLabel>

      <circle cx="290" cy="195" r="31" fill="#FFFFFF" stroke={colors.teal} strokeWidth="3" />
      <circle cx="353" cy="195" r="31" fill="#FFFFFF" stroke={colors.rose} strokeWidth="3" />
      <path className="svg-path" d="M306 195 L337 195" fill="none" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
      <path d="M337 195 L326 188 L326 202 Z" fill={colors.slate} />
      <circle cx="304" cy="180" r="5" fill={colors.text} />
      <circle cx="345" cy="180" r="5" fill={colors.text} />
      <SvgLabel x={274} y={270} fill={colors.muted} size={11}>electron transfer</SvgLabel>

      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle key={`${row}-${col}`} cx={470 + col * 36} cy={155 + row * 36} r="14" fill="#FFFFFF" stroke={colors.amber} strokeWidth="2.5" />
        ))
      )}
      {([[490, 176], [525, 160], [550, 205], [476, 222], [533, 242], [562, 165], [505, 228]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={colors.blue} />
      ))}
      <path className="svg-path" d="M465 255 C500 238, 538 267, 570 245" fill="none" stroke={colors.blue} strokeWidth="2" strokeDasharray="5 7" />
      <SvgLabel x={457} y={270} fill={colors.muted} size={11}>electron sea</SvgLabel>
    </svg>
  )
}

export function BiomoleculesSVG({
  className,
  accent = colors.blue,
  title: titleText = "Four biomolecule types: carbohydrate, protein, nucleic acid, and lipid",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <Panel x={60} y={70} width={235} height={135} label="Carbohydrate" accent={colors.amber} />
      <Panel x={345} y={70} width={235} height={135} label="Protein" accent={colors.teal} />
      <Panel x={60} y={235} width={235} height={125} label="Nucleic Acid" accent={colors.violet} />
      <Panel x={345} y={235} width={235} height={125} label="Lipid" accent={accent} />

      <polygon points="177,111 212,132 212,173 177,194 142,173 142,132" fill="#FFFFFF" stroke={colors.amber} strokeWidth="3" />
      {([[177, 111], [212, 132], [212, 173], [177, 194], [142, 173], [142, 132]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill={colors.amber} />
      ))}

      <path className="svg-path" d="M395 160 C420 105, 485 105, 502 150 C515 185, 465 198, 438 175 C418 158, 448 135, 472 154" fill="none" stroke={colors.teal} strokeWidth="3" strokeLinecap="round" />
      {[395, 425, 455, 485, 510].map((cx, i) => (
        <circle key={i} cx={cx} cy={i % 2 === 0 ? 160 : 132} r="8" fill={colors.teal} />
      ))}

      <path d="M137 260 C215 280, 215 315, 137 340" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <path d="M217 260 C139 280, 139 315, 217 340" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={150 + i * 16} y1={270 + i * 18} x2={204 - i * 16} y2={270 + i * 18} stroke={colors.teal} strokeWidth="2" strokeLinecap="round" />
      ))}

      <circle cx="430" cy="285" r="13" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
      <path d="M430 298 C420 316, 413 330, 405 346" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M430 298 C438 317, 450 330, 456 346" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <circle cx="500" cy="285" r="13" fill="#FFFFFF" stroke={colors.teal} strokeWidth="3" />
      <path d="M500 298 C490 316, 484 330, 475 346" fill="none" stroke={colors.teal} strokeWidth="3" strokeLinecap="round" />
      <path d="M500 298 C508 317, 520 330, 526 346" fill="none" stroke={colors.teal} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function CellsSVG({
  className,
  accent = colors.blue,
  title: titleText = "Prokaryotic and eukaryotic cell diagrams",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <Panel x={60} y={75} width={245} height={265} label="Prokaryotic Cell" accent={accent} />
      <Panel x={335} y={75} width={245} height={265} label="Eukaryotic Cell" accent={colors.violet} />

      <path className="svg-path" d="M105 220 C98 162, 158 124, 225 145 C286 164, 279 250, 224 280 C166 312, 111 274, 105 220 Z" fill="#FFFFFF" stroke={accent} strokeWidth="3" />
      <path d="M149 220 C166 195, 207 196, 225 222 C205 243, 169 246, 149 220 Z" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <path d="M272 224 C320 234, 315 275, 285 290" fill="none" stroke={colors.teal} strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={i} cx={135 + (i % 4) * 30} cy={165 + Math.floor(i / 4) * 65} r="4" fill={colors.amber} />
      ))}
      <SvgLabel x={128} y={314} fill={colors.muted} size={11}>DNA loop, ribosomes, flagellum</SvgLabel>

      <path className="svg-path" d="M386 214 C382 158, 430 125, 486 137 C548 150, 565 215, 528 265 C491 314, 392 288, 386 214 Z" fill="#FFFFFF" stroke={colors.violet} strokeWidth="3" />
      <circle cx="471" cy="212" r="40" fill={colors.soft} stroke={colors.text} strokeWidth="2.5" />
      <circle cx="471" cy="212" r="18" fill="#FFFFFF" stroke={colors.violet} strokeWidth="2" />
      <ellipse cx="420" cy="185" rx="20" ry="9" fill="none" stroke={colors.teal} strokeWidth="2.5" />
      <ellipse cx="527" cy="238" rx="22" ry="9" fill="none" stroke={colors.amber} strokeWidth="2.5" />
      <circle cx="424" cy="250" r="5" fill={accent} />
      <circle cx="525" cy="176" r="5" fill={colors.rose} />
      <circle cx="503" cy="280" r="4" fill={colors.teal} />
      <SvgLabel x={405} y={314} fill={colors.muted} size={11}>nucleus and organelles</SvgLabel>
    </svg>
  )
}

export function TissuesSVG({
  className,
  accent = colors.blue,
  title: titleText = "Four tissue types: epithelial, connective, muscle, and nervous tissue",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <Panel x={60} y={70} width={235} height={130} label="Epithelial" accent={accent} />
      <Panel x={345} y={70} width={235} height={130} label="Connective" accent={colors.teal} />
      <Panel x={60} y={230} width={235} height={130} label="Muscle" accent={colors.rose} />
      <Panel x={345} y={230} width={235} height={130} label="Nervous" accent={colors.violet} />

      {[0, 1].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect key={`${row}-${col}`} x={90 + col * 34} y={118 + row * 31} width="30" height="27" rx="7" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        ))
      )}

      <path d="M380 150 C425 115, 480 175, 545 132" fill="none" stroke={colors.teal} strokeWidth="2" />
      <path d="M380 170 C430 140, 470 185, 545 165" fill="none" stroke={colors.teal} strokeWidth="2" />
      <path d="M390 122 C425 168, 485 112, 535 180" fill="none" stroke={colors.border} strokeWidth="2" />
      {[395, 435, 472, 512, 545].map((cx, i) => (
        <circle key={i} cx={cx} cy={i % 2 ? 132 : 162} r="7" fill={colors.teal} />
      ))}

      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M90 ${270 + i * 18} C135 ${255 + i * 18}, 187 ${285 + i * 18}, 245 ${270 + i * 18}`} fill="none" stroke={colors.rose} strokeWidth="4" strokeLinecap="round" />
      ))}

      <circle cx="430" cy="292" r="15" fill="#FFFFFF" stroke={colors.violet} strokeWidth="3" />
      <path d="M445 292 C480 278, 500 250, 535 262" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <path d="M444 300 C482 315, 505 335, 545 330" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <path d="M420 282 C398 260, 380 260, 365 246" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <path d="M420 304 C398 324, 376 330, 360 345" fill="none" stroke={colors.violet} strokeWidth="3" strokeLinecap="round" />
      <circle cx="535" cy="262" r="5" fill={colors.amber} />
      <circle cx="545" cy="330" r="5" fill={colors.amber} />
      <circle cx="365" cy="246" r="5" fill={colors.amber} />
      <circle cx="360" cy="345" r="5" fill={colors.amber} />
    </svg>
  )
}

export function OrgansSVG({
  className,
  accent = colors.blue,
  title: titleText = "Cluster of organ icons connected to a central node",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <circle cx="320" cy="210" r="62" fill={colors.soft} stroke={colors.text} strokeWidth="2" />
      <SvgLabel x={292} y={215} fill={colors.text} size={15}>Organs</SvgLabel>

      <line x1="280" y1="165" x2="180" y2="105" stroke={colors.border} strokeWidth="2" />
      <line x1="360" y1="165" x2="465" y2="105" stroke={colors.border} strokeWidth="2" />
      <line x1="260" y1="235" x2="165" y2="305" stroke={colors.border} strokeWidth="2" />
      <line x1="380" y1="235" x2="475" y2="305" stroke={colors.border} strokeWidth="2" />
      <line x1="320" y1="148" x2="320" y2="80" stroke={colors.border} strokeWidth="2" />

      <circle cx="180" cy="105" r="45" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />
      <path d="M180 128 C160 112, 154 99, 159 88 C164 78, 176 80, 180 91 C184 80, 196 78, 201 88 C206 99, 200 112, 180 128 Z" fill="#FFFFFF" stroke={colors.rose} strokeWidth="3" strokeLinejoin="round" />
      <SvgLabel x={164} y={164} fill={colors.muted} size={11}>Heart</SvgLabel>

      <circle cx="465" cy="105" r="45" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />
      <path d="M465 83 L465 130" stroke={colors.blue} strokeWidth="3" strokeLinecap="round" />
      <path d="M459 102 C432 78, 420 128, 454 136" fill="none" stroke={colors.blue} strokeWidth="3" strokeLinecap="round" />
      <path d="M471 102 C498 78, 510 128, 476 136" fill="none" stroke={colors.blue} strokeWidth="3" strokeLinecap="round" />
      <SvgLabel x={450} y={164} fill={colors.muted} size={11}>Lungs</SvgLabel>

      <circle cx="320" cy="80" r="45" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />
      <path d="M294 85 C292 65, 308 52, 323 60 C335 49, 352 58, 350 77 C363 85, 354 103, 337 101 C327 113, 307 105, 310 94 C302 96, 296 92, 294 85 Z" fill="#FFFFFF" stroke={colors.violet} strokeWidth="3" strokeLinejoin="round" />
      <path d="M318 61 C316 75, 325 82, 315 99" fill="none" stroke={colors.violet} strokeWidth="2" />
      <path d="M336 61 C329 73, 338 83, 331 100" fill="none" stroke={colors.violet} strokeWidth="2" />
      <SvgLabel x={305} y={139} fill={colors.muted} size={11}>Brain</SvgLabel>

      <circle cx="165" cy="305" r="45" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />
      <path d="M171 275 C145 286, 140 319, 165 334 C190 318, 194 292, 171 275 Z" fill="#FFFFFF" stroke={colors.teal} strokeWidth="3" />
      <path d="M174 285 C164 298, 164 314, 171 326" fill="none" stroke={colors.teal} strokeWidth="2" />
      <SvgLabel x={145} y={364} fill={colors.muted} size={11}>Kidney</SvgLabel>

      <circle cx="475" cy="305" r="45" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />
      <path d="M443 313 C454 284, 490 273, 513 294 C512 318, 483 333, 452 326 C445 324, 440 321, 443 313 Z" fill="#FFFFFF" stroke={colors.amber} strokeWidth="3" strokeLinejoin="round" />
      <SvgLabel x={461} y={364} fill={colors.muted} size={11}>Liver</SvgLabel>
    </svg>
  )
}

export function OrganSystemsSVG({
  className,
  accent = colors.blue,
  title: titleText = "Human torso with major organ system pathways",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <circle cx="320" cy="95" r="34" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" />
      <path d="M250 355 C250 248, 267 156, 320 135 C373 156, 390 248, 390 355 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" strokeLinejoin="round" />

      <path className="svg-path" d="M320 136 C300 170, 285 220, 292 280 C298 320, 320 340, 320 355" fill="none" stroke={colors.rose} strokeWidth="3" strokeLinecap="round" />
      <path className="svg-path" d="M320 136 C343 176, 358 225, 348 281 C342 320, 320 340, 320 355" fill="none" stroke={colors.rose} strokeWidth="3" strokeLinecap="round" />
      <circle cx="320" cy="218" r="14" fill="#FFFFFF" stroke={colors.rose} strokeWidth="3" />

      <path className="svg-path" d="M320 135 L320 185" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M313 178 C284 145, 266 214, 305 230" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M327 178 C356 145, 374 214, 335 230" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />

      <path className="svg-path" d="M320 245 C290 262, 292 302, 322 314 C350 300, 351 263, 320 245 Z" fill="none" stroke={colors.amber} strokeWidth="3" strokeLinecap="round" />
      <path d="M320 247 C318 270, 335 287, 322 314" fill="none" stroke={colors.amber} strokeWidth="2" />

      <path className="svg-path" d="M320 60 C320 110, 300 130, 285 165 C270 204, 275 250, 260 310" fill="none" stroke={colors.violet} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 7" />
      <path className="svg-path" d="M320 60 C320 110, 340 130, 355 165 C370 204, 365 250, 380 310" fill="none" stroke={colors.violet} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 7" />
      <circle cx="320" cy="95" r="10" fill={colors.violet} opacity="0.85" />

      <SvgLabel x={430} y={145} fill={colors.rose}>Circulatory</SvgLabel>
      <SvgLabel x={430} y={175} fill={accent}>Respiratory</SvgLabel>
      <SvgLabel x={430} y={205} fill={colors.amber}>Digestive</SvgLabel>
      <SvgLabel x={430} y={235} fill={colors.violet}>Nervous</SvgLabel>
    </svg>
  )
}

export function HumanBeingSVG({
  className,
  accent = colors.blue,
  title: titleText = "Human being as a complex organism with internal network",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 640 420" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="600" height="380" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <circle className="svg-path" cx="320" cy="220" r="150" fill="none" stroke={colors.teal} strokeWidth="2" strokeDasharray="8 10" />

      <circle cx="320" cy="115" r="42" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" />
      <path d="M320 158 C265 185, 240 250, 238 355 L402 355 C400 250, 375 185, 320 158 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="3" strokeLinejoin="round" />

      {([[300, 205], [340, 205], [320, 245], [288, 285], [352, 285], [320, 325], [320, 135]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} className="svg-node" cx={cx} cy={cy} r={i === 6 ? 6 : 7} fill={i % 2 === 0 ? accent : colors.violet} />
      ))}
      <path className="svg-path" d="M320 135 L300 205 L320 245 L288 285 L320 325 L352 285 L320 245 L340 205 L320 135" fill="none" stroke={colors.border} strokeWidth="2" />

      {([[120, 145], [150, 280], [500, 130], [520, 290], [110, 340], [535, 350]] as [number, number][]).map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="6" fill={i % 2 ? colors.amber : colors.teal} />
          <path d={`M${cx} ${cy} C${cx + 45} ${cy - 20}, ${320} ${cy - 45}, 320 220`} fill="none" stroke={colors.border} strokeWidth="1.7" strokeDasharray="5 8" />
        </g>
      ))}

      <SvgLabel x={82} y={96} fill={colors.text}>environment signals</SvgLabel>
      <SvgLabel x={425} y={95} fill={colors.text}>homeostasis</SvgLabel>
      <SvgLabel x={269} y={385} fill={colors.muted}>self-regulating system</SvgLabel>
    </svg>
  )
}

export function EmergenceSVG({
  className,
  accent = colors.blue,
  title: titleText = "Emergence from simple parts to organized life",
  style,
}: SVGProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 720 360" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <rect x="20" y="20" width="680" height="320" rx="32" fill="#FFFFFF" stroke={colors.border} strokeWidth="2" />

      <SvgLabel x={82} y={72} fill={colors.text}>Parts</SvgLabel>
      {([[85, 145], [130, 112], [155, 175], [105, 220], [165, 245], [200, 140], [210, 220]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 7 : 5} fill={i % 2 ? colors.teal : accent} />
      ))}

      <path d="M250 180 L315 180" fill="none" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
      <path d="M315 180 L300 170 L300 190 Z" fill={colors.slate} />

      <SvgLabel x={350} y={72} fill={colors.text}>Organization</SvgLabel>
      {([[360, 135], [420, 120], [475, 150], [455, 220], [385, 230], [340, 185]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="8" fill={i % 2 ? colors.violet : colors.teal} />
      ))}
      <path className="svg-path" d="M360 135 L420 120 L475 150 L455 220 L385 230 L340 185 Z M360 135 L455 220 M420 120 L385 230" fill="none" stroke={colors.border} strokeWidth="2" />

      <path d="M515 180 L580 180" fill="none" stroke={colors.slate} strokeWidth="3" strokeLinecap="round" />
      <path d="M580 180 L565 170 L565 190 Z" fill={colors.slate} />

      <SvgLabel x={612} y={72} fill={colors.text}>Life</SvgLabel>
      <circle cx="630" cy="122" r="20" fill="#FFFFFF" stroke={colors.text} strokeWidth="2.5" />
      <path d="M630 145 C600 160, 588 197, 588 260 L672 260 C672 197, 660 160, 630 145 Z" fill="#FFFFFF" stroke={colors.text} strokeWidth="2.5" strokeLinejoin="round" />
      {([[616, 177], [644, 177], [630, 210], [610, 240], [650, 240]] as [number, number][]).map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill={i % 2 ? colors.violet : accent} />
      ))}
      <path d="M616 177 L630 210 L610 240 M644 177 L630 210 L650 240" fill="none" stroke={colors.border} strokeWidth="2" />

      <SvgLabel x={250} y={305} fill={colors.muted} size={13}>
        Simple parts + organization + interaction = complex life
      </SvgLabel>
    </svg>
  )
}

export function HierarchyPathwaySVG({
  className,
  title: titleText = "Vertical hierarchy pathway from particles to human being",
  style,
}: SVGProps) {
  const items: { type: LevelIconType; label: string; color: string; note: string }[] = [
    { type: "particles", label: "Fundamental Particles", color: colors.blue, note: "Smallest known building blocks" },
    { type: "atom", label: "Atoms", color: colors.teal, note: "Matter organized into elements" },
    { type: "molecule", label: "Molecules", color: colors.violet, note: "Atoms connected through bonds" },
    { type: "biomolecule", label: "Biomolecules", color: colors.amber, note: "Molecules of living systems" },
    { type: "cell", label: "Cells", color: colors.rose, note: "Basic unit of life" },
    { type: "tissue", label: "Tissues", color: colors.blue, note: "Specialized cell communities" },
    { type: "organ", label: "Organs", color: colors.teal, note: "Structures with specific functions" },
    { type: "system", label: "Organ Systems", color: colors.violet, note: "Integrated body functions" },
    { type: "human", label: "Human Being", color: colors.rose, note: "Complex self-regulating organism" },
  ]

  return (
    <svg className={className} style={style} viewBox="0 0 520 760" role="img" aria-label={titleText} fill="none">
      <title>{titleText}</title>

      <path className="svg-path" d="M100 85 L100 665" fill="none" stroke={colors.border} strokeWidth="4" strokeLinecap="round" />

      {items.map((item, index) => {
        const y = 90 + index * 72
        const isLast = index === items.length - 1

        return (
          <g key={item.label} className="timeline-node">
            <circle cx="100" cy={y} r={isLast ? 32 : 26} fill="#FFFFFF" stroke={item.color} strokeWidth="3" />
            <text x="148" y={y - 4} fill={colors.text} fontSize="16" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">
              {index + 1}. {item.label}
            </text>
            <text x="148" y={y + 18} fill={colors.muted} fontSize="12" fontFamily="Inter, system-ui, sans-serif">
              {item.note}
            </text>
            <text x="90" y={y + 5} fill={item.color} fontSize="13" fontWeight="700" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">
              {index + 1}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
