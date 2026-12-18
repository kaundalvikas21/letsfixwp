import { Fragment } from "react";
import { Check, Cue, Cut, Lights, Line, Piece, Progress, Resolved, Trace, ink, orange, paper, travel } from "./Parts";

export function Speed() {
  return <>
    {[0,1,2].map(i => <Trace key={i} d={`M${60-i*2} ${69+i*16}l${-18-i*6} 2`}
      at={220+i*110} width={4} color={paper} signal />)}
    <Trace d="M128 102C157 77 207 84 226 130" at={430} ms={1050} width={4} />
    <Trace signal d="M151 151L203 111" at={730} color={paper} />
    <Trace signal d="M222 141L212 144" color={paper} at={1140} ms={440} />
    <Check x={222} y={138} at={1540} />
  </>;
}

export function Vitals() {
  return <>
    {[119,180,241].map((x,i) => <Fragment key={x}>
      <Trace d={`M${x-24} 94a24 24 0 1 1 48 0`} width={4} at={230+390*i} ms={710} />
      <Line x={x-18} y={128} length={37} color={ink} width={5} at={700+i*390} />
      <Line signal x={x-18} y={128} length={37} color={paper} at={880+i*390} />
    </Fragment>)}
  </>;
}

export function Memory() {
  return <>
    <Trace signal d="M132 110l80-11" color={paper} at={230} />
    {[132,158,183].map((y,i) =>
      <Line key={y} x={133} y={y} length={93} at={890+i*130} width={3} signal color={paper} />)}
    <Check x={228} y={84} at={1410} />
  </>;
}

export function Overload() {
  const heat = "M121 0H177V29H121Z";
  return <>
    <Cut id="overload" hole={heat} />
    <Cue at={650} ms={600} effect="hide"><Piece id="overload" path={heat} /></Cue>
    <Cue at={650} ms={600}>
      <path d="M122 29h54v10h-54Z" fill="#a0a0ab" />
      <path d="M107 35h78" stroke={ink} strokeWidth="2.5" />
    </Cue>
    {[68,161].map((y,i) => <Cue key={y} x={166.5} y={y} effect="steady" at={190+i*110} ms={1390} to="rotate(270deg)">
      <g transform={`translate(-166.5 ${-y})`}>
        <Piece id="overload" name={`fan-${i}`} path={`M151.5 ${y}a15 15 0 1 1 30 0a15 15 0 1 1-30 0`} />
      </g>
    </Cue>)}
    <Cue at={580}>
      <circle cx="64" cy="120" r="26" fill="#ebeae8" />
      <path d="M91 96A36 36 0 0 1 100 120H90A26 26 0 0 0 83 103Z" fill={orange} />
    </Cue>
    <Cue x={64} y={120} at={580} ms={1000} effect="move" to="rotate(-99deg)">
      <path d="M0 0l31-15" stroke={orange} strokeWidth="5" />
      <circle r="8" fill={ink} />
    </Cue>
  </>;
}

export function Restore() {
  return <>
    <Lights x={272} y={112} dy={-27} />
    <Trace signal d="M154 116Q181 64 114 60" color={paper} at={500} ms={750} width={5} />
    <Progress x={39} y={86} filled={66} total={85} height={8} at={1070} ms={500} />
    <Check x={122} y={90} at={1550} />
  </>;
}

export function Migration() {
  return <>
    <Lights x={81} y={157} dy={-26} />
    {[0,1,2].map(i => <Trace signal key={i} d="M56 71C84 12 201 7 236 69" color={paper}
      at={440+i*220} ms={810} width={4} />)}
    <Lights x={272} y={105} dy={26} at={1160} />
    <Check x={237} y={82} at={1590} />
  </>;
}

export function Platform() {
  return <>
    <Trace signal d="M99 55Q145 20 179 69" color={paper} at={210} ms={740} />
    <Cue at={750} ms={650} to={travel(-44, -14) + " rotate(-5deg)"} x={236} y={111}>
      <rect x="-36" y="-17" width="72" height="38" rx="5" fill="#c9c9d1" />
      <circle cx="12" cy="-6" r="6" fill={paper} />
      <path d="M-35 20l21-21 13 13 8-8 17 16Z" fill={orange} />
    </Cue>
    <Trace d="M198 143h72m-72 9h43" at={1210} ms={770} color={ink} width={4} />
  </>;
}

export function Transfer() {
  return <>
    <Line signal x={29} y={130} length={31} at={170} color={orange} />
    <Trace signal d="M84 60Q135 2 207 54" width={5} color={paper} at={490} ms={830} />
    <Line x={246} y={123} length={32} color={ink} at={1210} width={4} ms={270} />
    <Line x={246} y={131} length={30} color={ink} at={1370} width={4} ms={270} />
    <Check at={1600} x={229} y={139} />
  </>;
}

export function Update() {
  return <>
    <Trace signal d="M137 85a35 35 0 1 1 4 20" color={paper} at={190} ms={1060} />
    <Cue at={610} x={222} y={146} to="scale(.9)">
      <circle r="10" fill={orange} /><path d="M-3-5l8 5-8 5Z" fill={paper} />
    </Cue>
    <Progress x={109} y={142} filled={51} total={100} height={10} at={850} ms={710} />
    <Check at={1560} x={222} y={146} />
  </>;
}

export function Upload() {
  return <>
    <Trace signal d="M199 143V110" color={paper} width={4} at={210} />
    <Cue at={660} ms={650} x={199} y={121} to={travel(-29, 16) + " rotate(10deg)"}>
      <rect x="-25" y="-25" width="56" height="51" rx="5" fill={orange} stroke={paper} strokeWidth="3" />
      <path d="M-23 21L-7-1 5 12 13 5 29 23Z" fill={paper} />
      <circle cx="14" cy="-10" r="6" fill={paper} />
    </Cue>
    <Resolved x={252} y={162} at={1220} size={.85} />
  </>;
}
