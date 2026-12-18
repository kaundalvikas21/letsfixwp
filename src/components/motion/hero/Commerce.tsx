import { Check, Cue, Cut, Detail, Lights, Line, Piece, Trace, ink, orange, paper, travel } from "./Parts";

export function Care() {
  return <>
    {[[103,82],[125,105],[149,129]].map(([x,y],i) =>
      <Trace key={x} d={`M${x-6} ${y}l4 4 8-9`} color={ink} width={3} at={210+i*300} ms={250} />)}
    <Trace d="M237 157l7 7 13-15" width={4} color={ink} at={1220} />
  </>;
}

export function Maintenance() {
  return <>
    <Trace signal d="M115 108l41-26" color={paper} at={190} />
    <Trace d="M125 58Q133 46 148 42" width={3} at={560} ms={350} />
    <Trace d="M202 70Q213 106 176 123" width={3} at={780} ms={600} />
    <Check x={203} y={111} at={1440} />
  </>;
}

export function Store() {
  return <>
    {[127,174,221].map((x,i) => <Line key={x} x={x} y={115} length={21} width={4} at={230+i*150} ms={270} />)}
    <Cue at={750} effect="move" ms={800} to={travel(75, 19)} x={183} y={149}>
      <Detail at={650} ms={200}>
        <Detail at={1250} ms={200} effect="hide">
          <rect x="-12" y="-10" width="24" height="23" rx="5" fill={orange} />
          <path d="M-5-6v-3a5 5 0 0 1 10 0v3" fill="none" stroke={paper} strokeWidth="2" />
        </Detail>
      </Detail>
    </Cue>
    <Check x={262} y={172} at={1410} />
  </>;
}

export function Storebuild() {
  return <>
    {[74,125,176].map((x,i) => <Cue key={x} at={320+i*280} x={x} y={122} to={travel(0, -8)}>
      <rect x="-21" y="-19" width="44" height="38" rx="5" fill={ink} />
      <path d="M-12-9h4l4 13H8l4-10H-7" stroke={paper} strokeWidth="2" fill="none" />
      <circle cx="-3" cy="9" r="2" fill={orange}/><circle cx="8" cy="9" r="2" fill={orange}/>
    </Cue>)}
    {[60,111,162].map((x,i) => <Line key={x} x={x} y={147} length={29} width={4} at={670+i*280} ms={350} />)}
  </>;
}

export function Storecare() {
  return <>
    <Trace signal d="M198 132l-41 12" at={190} color={paper} />
    <Trace d="M135 130a25 25 0 1 0 41-3" at={550} width={3} ms={870} />
    {[119,128,137].map((y,i) => <Trace key={y} d={`M241 ${y}l2 2 5-6`} color={ink} width={2} at={900+i*230} />)}
    <Check x={259} y={143} at={1540} />
  </>;
}

export function Cart() {
  return <>
    <Trace signal d="M138 160l30 12" color={paper} at={190} />
    <Trace d="M159 164a12 12 0 1 1-2 14" width={2} at={530} ms={600} />
    <Trace signal d="M190 163h58l-8-17-47-4" width={3} at={950} color={paper} ms={600} />
    <Check x={261} y={138} at={1410} />
  </>;
}

export function Checkout() {
  return <>
    {[0,1,2].map(i => <Trace key={i} d={`M${110+i*4} 101q${3+i} 4 1 ${6+i*3}`}
      at={220+i*130} width={2} color={orange} />)}
    <Cue at={690} x={157} y={112} to="scale(.94)">
      <path d="M-15-17H27L14 16H-27Z" fill="#f1f0ec" />
    </Cue>
    <Trace d="M146 111l8 9 18-17" at={920} width={5} />
    <Lights x={134} y={136} dx={15} at={1180} color={orange} />
    <Line signal x={128} y={165} length={24} at={1400} color={paper} />
  </>;
}

export function Receipt() {
  const envelope = "M187 65L203 51V16H285V118L230 112L188 102Z";
  return <>
    <Cut id="receipt" hole={envelope} />
    <Line signal x={46} y={111} length={39} color={orange} at={160} />
    <Cue at={520} ms={810} effect="move" to={travel(11, -13)}>
      <Piece id="receipt" path={envelope} />
    </Cue>
    <Trace d="M180 136Q219 133 235 108" at={690} width={2.5} />
    <Check x={258} y={91} at={1290} />
  </>;
}
