import { Check, Cue, Lights, Line, Trace, ink, orange, paper, travel } from "./Parts";

export function Code() {
  return <>
    <Trace signal d="M157 60l-19 14 19 14m25-34-16 41m26-34 18 13-18 14" at={180} ms={990} color={paper} width={4} />
    {[85,53,74,36].map((length,i) =>
      <Line key={i} x={125} y={105+i*12} length={length} width={5} at={610+i*200} color={i===2 ? orange : ink} />)}
    <Check x={241} y={141} at={1470} />
  </>;
}

export function Developer() {
  return <>
    <Lights x={96} y={19.5} dx={12} />
    <Trace d="M136 91h65m-65 10h53" color={ink} at={360} ms={850} width={5} />
    <Trace signal d="M213 136l-10 9 10 9m15-23-10 26m21-21 12 9-12 9" color={orange} at={820} ms={940} width={4} />
    <Check x={258} y={159} at={1540} />
  </>;
}

export function Design() {
  return <>
    <Trace d="M169 102l-13-15-24 24h55l-18-9" at={220} ms={1000} width={2} color={ink} />
    <Cue at={750} to={travel(0, 4)}>
      <path d="M132 111l24-24 13 14 7-6 13 16Z" fill={orange} />
      <circle cx="144" cy="73" r="6" fill={ink} />
    </Cue>
    <Trace d="M151 146h35m-35 9h25" color={ink} width={4} at={1120} />
  </>;
}

export function Layout() {
  return <>
    <Trace d="M92 83h58v61H92Z" width={2} at={180} ms={820} />
    <Cue at={690} x={125} y={114} to="rotate(-10deg)" ms={600}>
      <rect x="-34" y="-34" width="72" height="66" rx="4" fill="#ebeaea" />
      <rect x="-33" y="-31" width="59" height="59" rx="4" fill={orange} />
      <path d="M-31 24l21-24 13 14 8-8 13 18Z" fill={paper} />
      <circle cx="11" cy="-15" r="7" fill={paper} />
    </Cue>
    <Trace d="M95 153h47m-47 12h47" color={ink} at={1140} width={5} />
    <Check x={143} y={135} at={1360} />
  </>;
}

export function Redesign() {
  return <>
    <Cue x={152} y={106} effect="pulse" at={170} ms={540}>
      <circle r="14" stroke={orange} fill="none" strokeWidth="3" />
    </Cue>
    <Trace d="M170 113h80m-80 10h63" at={440} color={ink} width={5} ms={710} />
    {[0,1,2].map(i => <Cue key={i} at={800+i*190} to={travel(0, 5)}>
      <rect x={165+i*35} y="140" width="21" height="13" rx="3" fill={orange} />
      <path d={`M169 ${159}h14`} transform={`translate(${i*35} 0)`} stroke={ink} strokeWidth="3" />
    </Cue>)}
    <Trace signal d="M153 97Q186 106 211 99T258 94" color={paper} at={1160} ms={690} />
  </>;
}

export function Theme() {
  return <>
    {[108,118,128].map((y,i) => <Line key={i} x={119} y={y} length={i===2?44:60} at={220+i*120} width={5} color={ink} />)}
    <Cue at={650} to={travel(0, 4)}>
      <path d="M195 127l29-29 27 26 12-11 10 12-3 3Z" fill={orange} />
    </Cue>
    <Line x={176} y={147} length={30} at={1000} width={12} />
    <Line x={147} y={55} length={24} at={1280} width={5} />
  </>;
}

export function Plugin() {
  return <>
    <Trace signal d="M118 128l41-38" color={paper} at={260} />
    <Trace d="M160 83a9 9 0 1 1 0 8" color={ink} width={2} at={630} ms={600} />
    <Line x={140} y={134} length={97} at={1150} width={5} color={ink} ms={500} />
    <Line x={140} y={145} length={72} at={1320} width={5} color={ink} ms={500} />
  </>;
}

export function Search() {
  return <>
    <Line x={123} y={55} length={102} at={220} ms={830} color={ink} width={4} />
    {[146,119,87].map((y,i) => <Line key={y} signal x={174} y={y} length={70} at={650+i*200} ms={500} />)}
    <Line x={147} y={87} length={97} at={1270} width={5} color={ink} />
    <Cue x={131} y={92} at={1290} effect="pulse" to="scale(1.18)" ms={710}>
      <path d="M0-11l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill={orange} />
    </Cue>
  </>;
}

export function Agency() {
  return <>
    <Trace d="M118 65l72-6" at={300} width={9} />
    {[0,1,2].map(i => <Cue key={i} at={590+i*150} to={travel(0, 3)}>
      <rect x={115+i*29} y="81" width="24" height="13" rx="3" fill={ink} transform="rotate(-4 115 81)" />
    </Cue>)}
    <Trace d="M137 123Q159 140 185 132m-8-5 9 5-6 8" at={1130} width={2.5} />
    <Check x={204} y={137} at={1480} />
  </>;
}

export function Support() {
  return <>
    <Cue x={246} y={44} at={160} ms={200}>
      <circle r="21" fill={orange} />
      <path d="M0 0l9 9" stroke={paper} strokeWidth="4" />
    </Cue>
    <Cue x={246} y={44} effect="steady" at={310} ms={940} to="rotate(120deg)">
      <path d="M0 0L11-11" stroke={paper} strokeWidth="4" />
      <circle r="4" fill={paper} />
    </Cue>
    {[159,179,199].map((x,i) => <Cue key={x} x={x} y={71} at={490+i*170} ms={500} effect="pulse">
      <circle r="7" fill={orange} />
    </Cue>)}
    <Cue at={1290}>
      <rect x="146" y="58" width="67" height="27" rx="8" fill="#363640" />
    </Cue>
    <Line x={156} y={66} length={47} at={1420} ms={270} width={4} color={paper} />
    <Line x={156} y={76} length={30} at={1570} ms={270} width={4} color={paper} />
  </>;
}
