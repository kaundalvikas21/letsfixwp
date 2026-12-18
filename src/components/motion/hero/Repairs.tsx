import { Check, Cue, Cut, Detail, Drawing, Lights, Line, Piece, Resolved, Trace, ink, orange, paper, travel } from "./Parts";

export function Repair() {
  return <>
    <Trace signal d="M242 140l-69 2" color={paper} at={220} ms={500} />
    <Trace d="M149 125l3-5 8-4 1-8 7-5 3-12 10-6-1-12 5-9" width={4} at={580} ms={1000} />
    <Cue at={1450} ms={350}>
      <path d="M140 54h47v49l-17 13h-7l-21 19h-5l-15 20h-5l20-34v-13h3Z" fill="#ebeae9" />
    </Cue>
    <Check x={177} y={66} at={1620} />
  </>;
}

export function Blank() {
  return <>
    <Cue effect="pulse" at={180} ms={850}>
      <path d="M107 100L238 44V164L107 114Z" fill="#ffc174" opacity=".36" />
    </Cue>
    <Cue at={600} to={travel(0, 5)}>
      <rect x="122" y="55" width="144" height="48" rx="5" fill="#42424d" />
      <path d="M160 103l33-33 21 21 12-12 25 24" fill="#b5b5bf" />
      <circle cx="143" cy="72" r="8" fill={orange} />
    </Cue>
    {[0,1,2].map(i => <Cue key={i} at={900 + i * 110} to={travel(0, 5)}>
      <rect x={122 + i*50} y="113" width="44" height="21" rx="4" fill="#babac2" />
      <path d={`M${125 + i*50} 143h32`} stroke={ink} strokeWidth="4" />
    </Cue>)}
    <Check x={264} y={149} at={1480} />
  </>;
}

export function Critical() {
  return <>
    <Line signal x={135} y={93} length={61} at={230} color={paper} />
    <Cue at={700} to={travel(0, 3)}>
      <rect x="198" y="40" width="65" height="62" rx="5" fill="#eae9e8" />
      <path d="M137 93h56" stroke={ink} strokeWidth="6" />
    </Cue>
    <Trace d="M216 64l-9 9 9 9m19-18 9 9-9 9m-6-22-7 26" at={830} ms={850} width={4}/>
    <Check x={248} y={99} at={1460} />
  </>;
}

export function Emergency() {
  return <>
    {[200, 620].map(at => <Cue key={at} at={at} effect="pulse">
      <path d="M165 40q0-28 14-28t14 28" fill="#fff0b3" />
      <path d="M151 18l-10-8m9 19-17-3m72-8 11-8m-9 19 17-3" stroke={paper} strokeWidth="3" />
    </Cue>)}
    <Trace signal d="M114 123h19l7-16 7 23 7-14 5 9h8l6 10h70" color={paper} at={490} ms={920} />
    <Trace d="M182 135h14l7-16 7 22 6-14 5 8h23" color={orange} at={1190} ms={840} />
    <Check x={246} y={135} at={1630} />
  </>;
}

export function Gateway() {
  const gap = "M151 113H174V137H151Z";
  return <>
    <Cut id="gateway" hole={gap} />
    <Lights x={79} y={73} dy={23} n={4} />
    <Cue effect="hide" at={630}><Piece id="gateway" path={gap} /></Cue>
    <Line x={129} y={124.5} length={78} at={790} ms={680} />
    <Line signal x={129} y={124.5} length={78} at={970} color={paper} />
    <Lights x={250} y={71} dy={24} n={4} at={1390} />
    <Check x={163} y={124.5} at={1540} />
  </>;
}

export function Server() {
  return <>
    <Lights x={192} y={108} n={1} at={200} r={5} />
    <Line signal x={111} y={118} length={93} color={paper} at={400} />
    <Trace d="M212 100l19-4m-19 21 19-5" color={orange} width={3} at={780} ms={350} />
    <Lights x={220} y={60} n={1} at={1050} color={orange} r={4} />
    <Lights x={219} y={150} n={1} at={1250} color={orange} r={4} />
    <Resolved x={251} y={152} at={1430} />
  </>;
}

export function Modules() {
  const piece = "M181 158H204V141H183V129H189V108H272V191H178V160Z";
  return <>
    <Cut id="modules" hole={piece} />
    <Drawing><path d="M189 108H233V140H183V129H189Z" fill="#ebeae9" /></Drawing>
    <Cue effect="move" at={490} ms={650} to={travel(-21, 0)}>
      <Piece id="modules" path={piece} />
    </Cue>
    <Trace signal d="M135 165V141L224 142V163" at={1080} ms={640} color={paper} />
    <Check x={175} y={114} at={1390} />
  </>;
}

export function Missing() {
  return <>
    <Trace d="M182 133v26" width={3} at={300} ms={630} />
    <Cue x={0} y={32} at={770} to={travel(0, -7)} ms={500}>
      <rect x="162" y="122" width="42" height="37" rx="5" fill={paper} stroke={orange} strokeWidth="2" />
      <path d="M171 134h18m-18 7h24m-24 7h13" stroke={ink} strokeWidth="3" />
    </Cue>
    <Trace signal d="M182 133v6h58v15" color={orange} at={1080} />
    <Check x={201} y={181} at={1380} />
  </>;
}

export function Redirect() {
  return <>
    <Trace signal d="M133 31C37-10 10 129 105 135C174 138 171 19 218 28C296 27 287 164 184 151" at={200} ms={1280} width={6} color={paper} />
    <Line x={182} y={115} length={39} at={1270} width={4} color={ink} />
    <Check x={242} y={83} at={1520} />
  </>;
}

export function Access() {
  return <>
    <Lights x={134} y={70} dx={6} n={6} r={2.2} color={orange} />
    <Line signal x={107} y={151} length={53} at={620} color={paper} />
    <Cue at={930} ms={200}>
      <path d="M130 121V89H197V121Z" fill="#ebeae9" />
    </Cue>
    <Cue x={138} y={121} effect="move" at={980} ms={500} to="rotate(-12deg)">
      <Detail at={930} ms={200}>
        <path d="M0 0a25 25 0 0 1 50 0" stroke="#878891" strokeWidth="12" />
        <path d="M-2-2a25 25 0 0 1 50 0" stroke="#c6c7ce" strokeWidth="7" />
      </Detail>
    </Cue>
    <Check x={200} y={138} at={1430} />
  </>;
}

export function Mail() {
  const plane = "M226 18H284V54H253V49L238 54V39L225 34Z";
  return <>
    <Cut id="mail" hole={plane} />
    <Trace signal d="M141 73l52-9" at={210} color={orange} />
    <Cue at={690} effect="move" ms={760} to={travel(19, -14)}>
      <Piece id="mail" path={plane} />
    </Cue>
    <Trace d="M226 77Q248 71 259 45" width={2} at={800} ms={850} />
    <Check x={201} y={42} r={13} at={1240} />
  </>;
}

export function Reset() {
  return <>
    <Trace signal d="M126 132l58 16" at={230} color={paper} />
    <Trace d="M212 140V128a18 18 0 0 1 36 0v12" at={660} ms={730} width={3} />
    <Check x={230} y={165} at={1380} />
  </>;
}
