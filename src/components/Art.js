import { useId } from './useId'

const BLUE = '#a5c8ff'
const AMBER = '#ffb5a0'
const GREEN = '#7ee04a'
const MUTED = '#404753'

const polar = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

const arc = (cx, cy, r, from, to) => {
  const [x1, y1] = polar(cx, cy, r, from)
  const [x2, y2] = polar(cx, cy, r, to)
  return `M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`
}

const Grid = ({ w, h }) => {
  const id = useId('grid')
  return (
    <>
      <defs>
        <pattern id={id} width='20' height='20' patternUnits='userSpaceOnUse'>
          <path d='M20 0H0V20' fill='none' stroke={MUTED} strokeWidth='.5' opacity='.35' />
        </pattern>
      </defs>
      <rect x={-w} y={-h} width={w * 3} height={h * 3} fill={`url(#${id})`} />
    </>
  )
}

const Svg = ({ w, h, children }) => (
  <svg className='art' viewBox={`0 0 ${w} ${h}`} preserveAspectRatio='xMidYMid meet' aria-hidden='true'>
    <Grid w={w} h={h} />
    {children}
  </svg>
)

// Crank phase per cylinder of an inline-six (1-6, 2-5 and 3-4 move together).
const PHASE = [0, 1, 2, 2, 1, 0]
const FIRING = [1, 5, 3, 6, 2, 4]

const InlineSix = () => (
  <Svg w={400} h={300}>
    <path d='M28 219h344' stroke={MUTED} strokeWidth='10' strokeLinecap='round' />
    {PHASE.map((phase, i) => {
      const x = 46 + i * 53
      const order = FIRING.indexOf(i + 1)
      return (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d='M0 182V62h43v120' fill='none' stroke={MUTED} strokeWidth='2' />
          <rect x='4' y='64' width='35' height='12' fill={AMBER} className='spark' style={{ animationDelay: `${order * 0.8 - 4.8}s` }} />
          <text x='21.5' y='50' fill='#8a919f' fontSize='11' textAnchor='middle'>{i + 1}</text>
          <g className='piston' style={{ animationDelay: `${phase * 0.8 - 2.4}s` }}>
            <rect x='3' y='78' width='37' height='36' rx='3' fill='#202020' stroke={BLUE} strokeWidth='1.8' />
            <path d='M4 86h35M4 92h35M4 98h35' stroke={BLUE} opacity='.6' />
            <circle cx='21.5' cy='107' r='3.5' fill='none' stroke={AMBER} strokeWidth='1.5' />
            <path d='M18.5 112 16 190h11l-2.5-78' fill='#202020' stroke={BLUE} strokeWidth='1.5' />
            <circle cx='21.5' cy='196' r='10' fill='#202020' stroke={BLUE} strokeWidth='1.8' />
            <circle cx='21.5' cy='196' r='3' fill={AMBER} />
          </g>
        </g>
      )
    })}
    <text x='200' y='276' fill={AMBER} fontSize='11' textAnchor='middle' letterSpacing='2'>M52 / FIRING ORDER 1-5-3-6-2-4</text>
  </Svg>
)

const Tach = () => {
  const angle = (k) => 150 + (k / 14) * 240
  return (
    <Svg w={320} h={300}>
      <path d={arc(160, 160, 118, 150, 390)} fill='none' stroke={MUTED} strokeWidth='10' />
      <path d={arc(160, 160, 118, 150, angle(9))} fill='none' stroke={GREEN} strokeWidth='10' opacity='.85' />
      <path d={arc(160, 160, 118, angle(12), 390)} fill='none' stroke='#ff5625' strokeWidth='10' />
      {Array.from({ length: 29 }, (_, i) => {
        const a = angle(i / 2)
        const [x1, y1] = polar(160, 160, 108, a)
        const [x2, y2] = polar(160, 160, i % 2 ? 103 : 96, a)
        const [tx, ty] = polar(160, 160, 82, a)
        return (
          <g key={i}>
            <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke='#c0c7d6' strokeWidth={i % 2 ? 1 : 2} />
            {i % 2 === 0 && <text x={tx} y={ty + 4} fill='#c0c7d6' fontSize='12' textAnchor='middle'>{i / 2}</text>}
          </g>
        )
      })}
      <g className='needle'>
        <path d='M160 160L248 160' stroke={GREEN} strokeWidth='4' strokeLinecap='round' />
      </g>
      <circle cx='160' cy='160' r='12' fill='#202020' stroke={GREEN} strokeWidth='2' />
      <text x='160' y='206' fill='#8a919f' fontSize='10' textAnchor='middle' letterSpacing='2'>x1000 r/min</text>
      <text x='160' y='252' fill={GREEN} fontSize='12' textAnchor='middle' letterSpacing='3'>NINJA 400</text>
    </Svg>
  )
}

const Stream = () => {
  const rows = [40, 75, 110, 145, 180, 215, 250]
  return (
    <Svg w={320} h={300}>
      {rows.map((y, i) => {
        const inbound = `M20 ${y}C100 ${y} 90 145 150 145`
        return (
          <g key={y}>
            <path d={inbound} fill='none' stroke={MUTED} strokeWidth='1.5' />
            <path d={inbound} fill='none' stroke={i % 3 ? BLUE : AMBER} strokeWidth='2' className='flow' style={{ animationDelay: `${i * -0.7}s` }} />
            <rect x='10' y={y - 5} width='14' height='10' rx='2' fill='#202020' stroke={BLUE} strokeWidth='1.5' />
          </g>
        )
      })}
      {[90, 145, 200].map((y, i) => (
        <g key={y}>
          <path d={`M170 145C220 145 220 ${y} 270 ${y}`} fill='none' stroke={MUTED} strokeWidth='1.5' />
          <path d={`M170 145C220 145 220 ${y} 270 ${y}`} fill='none' stroke={BLUE} strokeWidth='2' className='flow' style={{ animationDelay: `${i * -0.9}s` }} />
          <rect x='270' y={y - 12} width='36' height='24' rx='3' fill='#202020' stroke={BLUE} strokeWidth='1.5' />
          <path d={`M276 ${y - 4}h24M276 ${y + 3}h16`} stroke={i === 1 ? AMBER : BLUE} opacity='.8' />
        </g>
      ))}
      <circle cx='160' cy='145' r='30' fill='#202020' stroke={BLUE} strokeWidth='2' />
      <circle cx='160' cy='145' r='20' fill='none' stroke={AMBER} strokeWidth='1.5' strokeDasharray='4 5' />
      <circle cx='160' cy='145' r='6' fill={BLUE} />
      <text x='160' y='198' fill='#8a919f' fontSize='10' textAnchor='middle' letterSpacing='2'>DIGITAL TWIN</text>
    </Svg>
  )
}

const code = [
  ['$ pintos -v -k -- -q run alarm-multiple', '#c0c7d6'],
  ['Kernel command line: -q run alarm-multiple', '#8a919f'],
  ['void thread_yield (void) {', BLUE],
  ['  old_level = intr_disable ();', '#c0c7d6'],
  ['  list_push_back (&ready_list, &cur->elem);', '#c0c7d6'],
  ['  cur->status = THREAD_READY;', '#c0c7d6'],
  ['  schedule ();', AMBER],
  ['  intr_set_level (old_level);', '#c0c7d6'],
  ['}', BLUE],
]

const Terminal = () => (
  <Svg w={460} h={230}>
    <rect x='30' y='16' width='400' height='200' rx='5' fill='#0e0e0e' stroke={MUTED} />
    {[AMBER, '#8a919f', BLUE].map((c, i) => <circle key={c} cx={46 + i * 14} cy='31' r='4' fill={c} opacity='.8' />)}
    {code.map(([line, color], i) => (
      <text key={line} x='46' y={58 + i * 18} fill={color} fontSize='12' xmlSpace='preserve'>{line}</text>
    ))}
  </Svg>
)

const nodes = [[150, 110, 22], [70, 60, 10], [60, 150, 12], [120, 190, 8], [230, 60, 14], [250, 150, 10], [200, 195, 7], [110, 40, 6], [285, 95, 7]]
const edges = [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 5], [7, 1], [7, 4], [8, 4], [8, 5], [3, 2], [6, 0]]

const Graph = () => (
  <Svg w={320} h={230}>
    {edges.map(([a, b]) => (
      <path key={`${a}-${b}`} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} stroke={BLUE} strokeWidth='1.5' opacity='.45' />
    ))}
    {nodes.map(([x, y, r], i) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill='#202020' stroke={i === 0 ? AMBER : BLUE} strokeWidth='2' />
    ))}
    <text x='150' y='114' fill={AMBER} fontSize='11' textAnchor='middle'>PR</text>
  </Svg>
)

const Lidar = () => (
  <Svg w={320} h={230}>
    <path d='M30 30H290V100H230V200H90V130H30Z' fill='#0e0e0e' stroke={MUTED} strokeWidth='3' />
    {[25, 50, 75].map((r) => <circle key={r} cx='160' cy='115' r={r} fill='none' stroke={BLUE} opacity='.25' />)}
    {[[290, 60], [290, 90], [230, 130], [230, 170], [200, 200], [140, 200], [90, 170], [60, 130], [30, 90], [80, 30], [160, 30], [240, 30]].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <path d={`M160 115L${x} ${y}`} stroke={BLUE} opacity='.2' />
        <circle cx={x} cy={y} r='3' fill={AMBER} />
      </g>
    ))}
    <path className='sweep' d='M160 115L160 45A70 70 0 0 1 209 65Z' fill={BLUE} opacity='.25' />
    <rect x='148' y='107' width='24' height='16' rx='3' fill='#202020' stroke={BLUE} strokeWidth='2' />
  </Svg>
)

const Cymbal = () => (
  <Svg w={320} h={230}>
    <path d='M160 92V205M120 205H200' stroke={MUTED} strokeWidth='3' />
    <ellipse cx='160' cy='92' rx='118' ry='26' fill='#202020' stroke={AMBER} strokeWidth='2' />
    {[90, 62, 34].map((rx) => <ellipse key={rx} cx='160' cy='92' rx={rx} ry={rx / 4.6} fill='none' stroke={AMBER} opacity='.3' />)}
    <ellipse cx='160' cy='88' rx='16' ry='5' fill={AMBER} opacity='.8' />
    <g transform='translate(222 128) rotate(-8)'>
      <path d='M0 0H58L70 13L58 26H0Z' fill='#0e0e0e' stroke={BLUE} strokeWidth='2' />
      <circle cx='60' cy='13' r='3' fill={BLUE} />
      <text x='27' y='18' fill={BLUE} fontSize='13' textAnchor='middle'>$</text>
    </g>
  </Svg>
)

const Pipe = () => (
  <Svg w={320} h={230}>
    <path d='M40 160H150A40 40 0 0 0 190 120V40' fill='none' stroke={BLUE} strokeWidth='16' strokeLinecap='round' opacity='.85' />
    <path d='M150 160H230' stroke={AMBER} strokeWidth='16' strokeLinecap='round' />
    <rect x='138' y='146' width='24' height='28' rx='4' fill='#202020' stroke={BLUE} strokeWidth='2' />
    <rect x='176' y='96' width='28' height='24' rx='4' fill='#202020' stroke={BLUE} strokeWidth='2' />
    <circle cx='262' cy='160' r='16' fill='#202020' stroke={GREEN} strokeWidth='2' />
    <text x='262' y='165' fill={GREEN} fontSize='13' textAnchor='middle'>$</text>
  </Svg>
)

const receiptLines = [['Pumpkin (large)', '4.00'], ['Cheese, for mice', '1.20'], ['Glass slipper x2', '80.00'], ['Late fee', '12.00']]

const Receipt = () => (
  <Svg w={320} h={230}>
    <path d='M90 14H230V206L216 198L202 206L188 198L174 206L160 198L146 206L132 198L118 206L104 198L90 206Z' fill='#0e0e0e' stroke={MUTED} strokeWidth='2' />
    <text x='160' y='38' fill={AMBER} fontSize='11' textAnchor='middle'>★ RECEIPT ★</text>
    <path d='M102 48H218' stroke={MUTED} strokeDasharray='4 3' />
    {receiptLines.map(([item, price], i) => (
      <g key={item} opacity={i < 2 ? 1 : 0.35}>
        <text x='102' y={70 + i * 22} fill={BLUE} fontSize='10'>{item}</text>
        <text x='218' y={70 + i * 22} fill={BLUE} fontSize='10' textAnchor='end'>{price}</text>
      </g>
    ))}
    <path d='M102 160H218' stroke={MUTED} strokeDasharray='4 3' />
    <text x='160' y='182' fill={AMBER} fontSize='14' textAnchor='middle'>WHO AM I?</text>
  </Svg>
)

const Server = () => (
  <Svg w={320} h={230}>
    <rect x='100' y='20' width='120' height='190' rx='6' fill='#0e0e0e' stroke={MUTED} strokeWidth='2' />
    {[40, 80, 120, 160].map((y, i) => (
      <g key={y}>
        <rect x='114' y={y} width='92' height='28' rx='3' fill='#202020' stroke={BLUE} strokeWidth='1.5' opacity='.8' />
        <circle cx='126' cy={y + 14} r='3' fill={i === 0 ? GREEN : BLUE} />
        {[150, 162, 174, 186].map((x) => <path key={x} d={`M${x} ${y + 8}V${y + 20}`} stroke={MUTED} strokeWidth='2' />)}
      </g>
    ))}
    <path d='M60 200H260' stroke={MUTED} strokeWidth='2' />
    <path d='M244 34L262 46V64C262 76 254 84 244 88C234 84 226 76 226 64V46Z' fill='#202020' stroke={AMBER} strokeWidth='2' />
  </Svg>
)

const Globe = () => (
  <Svg w={320} h={230}>
    <circle cx='160' cy='118' r='82' fill='#0e0e0e' stroke={BLUE} strokeWidth='2' />
    <ellipse cx='160' cy='118' rx='38' ry='82' fill='none' stroke={BLUE} opacity='.4' />
    <path d='M78 118H242M88 78H232M88 158H232' stroke={BLUE} opacity='.3' />
    <path d='M92 70C140 20 220 40 236 96' fill='none' stroke={AMBER} strokeWidth='2' strokeDasharray='5 5' />
    <circle cx='92' cy='70' r='5' fill={AMBER} />
    <g transform='translate(236 96) rotate(70)'><path d='M0 -10L6 8L0 4L-6 8Z' fill={AMBER} /></g>
    <g transform='translate(246 168)'>
      <circle r='20' fill='#202020' stroke={GREEN} strokeWidth='2' />
      <text y='5' fill={GREEN} fontSize='14' textAnchor='middle'>$</text>
    </g>
  </Svg>
)

const treeNodes = [[160, 36], [100, 96], [220, 96], [70, 156], [130, 156], [190, 156], [250, 156]]
const Tree = () => (
  <Svg w={320} h={230}>
    {[[0, 1, '0'], [0, 2, '1'], [1, 3, '0'], [1, 4, '1'], [2, 5, '0'], [2, 6, '1']].map(([a, b, bit]) => (
      <g key={`${a}-${b}`}>
        <path d={`M${treeNodes[a][0]} ${treeNodes[a][1]}L${treeNodes[b][0]} ${treeNodes[b][1]}`} stroke={BLUE} strokeWidth='1.5' opacity='.5' />
        <text x={(treeNodes[a][0] + treeNodes[b][0]) / 2 + (bit === '0' ? -10 : 10)} y={(treeNodes[a][1] + treeNodes[b][1]) / 2} fill={AMBER} fontSize='11' textAnchor='middle'>{bit}</text>
      </g>
    ))}
    {treeNodes.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={i < 3 ? 12 : 16} fill='#202020' stroke={i < 3 ? MUTED : BLUE} strokeWidth='2' />
    ))}
    {['e', 't', 'a', 'o'].map((c, i) => <text key={c} x={treeNodes[i + 3][0]} y='161' fill={BLUE} fontSize='13' textAnchor='middle'>{c}</text>)}
    <text x='160' y='208' fill={MUTED} fontSize='11' textAnchor='middle'>e=00 t=01 a=10 o=11</text>
  </Svg>
)

const Phone = () => (
  <Svg w={320} h={230}>
    <rect x='112' y='14' width='96' height='202' rx='14' fill='#0e0e0e' stroke={MUTED} strokeWidth='2' />
    <circle cx='160' cy='64' r='16' fill='#202020' stroke={BLUE} strokeWidth='2' />
    <rect x='126' y='98' width='68' height='18' rx='4' fill='#202020' stroke={MUTED} />
    <rect x='126' y='124' width='68' height='18' rx='4' fill='#202020' stroke={MUTED} />
    <text x='134' y='137' fill={MUTED} fontSize='10'>••••••</text>
    <rect x='126' y='154' width='68' height='20' rx='10' fill={AMBER} opacity='.85' />
    <path d='M150 200H170' stroke={MUTED} strokeWidth='3' strokeLinecap='round' />
  </Svg>
)

const art = { inlineSix: InlineSix, tach: Tach, stream: Stream, terminal: Terminal, graph: Graph, lidar: Lidar, cymbal: Cymbal, pipe: Pipe, receipt: Receipt, server: Server, globe: Globe, tree: Tree, phone: Phone }

const Art = ({ name }) => {
  const Drawing = art[name]
  return <Drawing />
}

export default Art
