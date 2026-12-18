import { Fragment } from "react";
import { Check, Cue, Detail, Lights, Line, Resolved, Trace, ink, orange, paper, travel } from "./Parts";

export function Security() {
  return <>
    <Trace d="M143 47Q173 64 198 73Q202 140 143 179Q87 144 86 73Q121 63 143 47" at={240} ms={1370} width={3} />
    <Trace signal d="M123 113l15 17 30-34" color={paper} width={5} at={1370} ms={500} />
  </>;
}

export function Audit() {
  return <>
    {[63,89,115].map((y,i) => <Fragment key={y}>
      <Line signal x={193} y={y} length={28} at={170+i*300} color={paper} ms={350} />
      <Trace d={`M238 ${y}l4 4 8-9`} at={400+i*300} color={ink} ms={250} />
    </Fragment>)}
    <Trace d="M137 52Q156 63 168 64Q171 106 137 126Q106 108 107 64Q123 60 137 52" at={1080} ms={960} />
  </>;
}

export function Malware() {
  return <>
    <Trace d="M166 52a40 40 0 1 1-.1 0" at={170} ms={960} color={ink} width={2} />
    <Cue x={166} y={92} at={350} ms={860} effect="steady" to={travel(0, 46)}>
      <Detail effect="pulse" ms={850} at={350}>
        <path d="M-28-23H28" stroke={orange} strokeWidth="3" />
      </Detail>
    </Cue>
    <Cue at={1020} x={166} y={92} to="scale(.9)">
      <circle r="35" fill="#e9e8e9" />
    </Cue>
    <Trace d="M148 92l13 12 22-26" at={1190} width={7} />
  </>;
}

export function Intruder() {
  return <>
    <Trace signal d="M144 103Q112 53 173 39Q232 49 197 108" color={paper} at={220} ms={840} />
    <Cue x={172} y={77} at={860} to="scale(.92)">
      <circle r="31" fill="#ebeae9" />
      <circle r="20" stroke={orange} strokeWidth="5" fill="none" />
    </Cue>
    <Trace d="M159 63l27 28" width={5} at={1080} />
    <Check x={195} y={102} at={1420} />
  </>;
}

export function Warning() {
  return <>
    {[0,1].map(i => <Line key={i} signal x={112} y={114+i*34} length={137} color={paper} width={5} at={200+i*260} ms={750} />)}
    <Cue x={182} y={66} at={890} ms={550} to={travel(0, -5)}>
      <path d="M-30-27H31V31H12L6 18H-6L-12 31H-30Z" fill="#ebeae9" />
      <path d="M0-24L21-15Q21 8 0 19Q-21 8-21-15Z" fill={ink} />
    </Cue>
    <Trace d="M173 61l7 7 12-14" at={1210} width={4} />
    <Resolved x={182} y={119} at={1520} size={1.1} />
  </>;
}

export function Ssl() {
  return <>
    <Trace signal d="M175 88l-41-5" at={240} color={paper} />
    <Trace d="M145 53Q146 58 146 70" color="#b8b9c1" at={710} ms={270} width={7} />
    <Trace d="M128 82v9" color={orange} at={920} ms={200} width={4} />
    <Resolved x={84.5} y={80} at={1070} size={.55} />
  </>;
}

export function Spam() {
  return <>
    <Line x={137} y={75} length={55} color={ink} at={220} ms={700} width={5} />
    <Cue at={610}>
      <path d="M175 102l36-9 5 30-35 1-10-8Z" fill="#efeeee" />
      <path d="M180 113h26" stroke="#afb0b9" strokeWidth="5" />
    </Cue>
    <Cue effect="move" at={610} ms={810} to={travel(55, 26) + " rotate(38deg)"} x={192} y={109}>
      <Detail at={610} ms={200}>
        <Detail effect="hide" at={1250} ms={200}>
          <g transform="rotate(-12)">
            <rect x="-17" y="-10" width="34" height="21" rx="4" fill={orange} />
            <path d="M-2 0l3-4a4 4 0 0 1 6 5l-3 3m-2-4-3 4a4 4 0 0 1-6-5l3-3" stroke={paper} fill="none" strokeWidth="2" />
          </g>
        </Detail>
      </Detail>
    </Cue>
    <Line x={144} y={142} length={52} at={1210} width={5} color={ink} />
  </>;
}

export function Diagnosis() {
  return <>
    <Line x={128} y={73} length={73} at={190} width={4} ms={840} color={ink} />
    <Lights x={222} y={73} n={1} r={7} at={740} />
    <Trace d="M134 89h82m-82 9h61" at={940} color={ink} ms={720} width={4} />
    <Trace d="M113 164h37m-37 4h28" at={1370} width={2} />
  </>;
}
