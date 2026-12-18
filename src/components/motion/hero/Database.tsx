import { Check, Cue, Cut, Drawing, Lights, Piece, Trace, travel } from "./Parts";

export function Database() {
  // Isolate the socket and warning marks. The joint's front rim stays above
  // the moving socket, and the cable unreels behind it from the server.
  const trace = "M248.5 134.75C248.5 154.25 232 157 215 157L104 156.5Q89 156 89 138V127";
  return <>
    <Cut id="database" hole="M148 124V140H174.5V124Z M170.5 140V174H207V140Z" />
    <Lights x={275.75} y={65.5} dy={27} />
    <Cue at={190} ms={660} effect="pulse" to={travel(0, -3)}>
      <path d="M155 138l-5-5m11 2v-9m5.5 12 5.5-5" stroke="#ff6038" strokeWidth="2" />
    </Cue>
    {/* Fixed window from x=143 to x=208 on the 300-unit drawing board. */}
    <div className="absolute inset-0" style={{ clipPath: "inset(70% 30.6667% 12.5% 47.6667%)" }}>
      <Cue effect="move" at={610} ms={570} to={travel(-37, 0)}>
        <defs>
          <linearGradient id="db-flex" x2="0" y2="1">
            <stop stopColor="#ff845a"/><stop offset=".16" stopColor="#ff6038"/>
            <stop offset=".84" stopColor="#ff6137"/><stop offset="1" stopColor="#da4722"/>
          </linearGradient>
        </defs>
        <path d="M200.5 153.25h47V160h-47Z" fill="url(#db-flex)" />
        <Piece id="database" path="M170 140H204.5V173H170Z" />
      </Cue>
    </div>
    <Drawing>
      <Piece id="database" name="rim" path="M138 139.5H142Q144.5 140 144.75 146.5L143.75 148V164L144.75 165Q144.5 170 142 171.25H138Z" />
    </Drawing>
    <Trace signal d={trace} color="#ff995e" width={4} at={1140} ms={635} />
    <Trace signal d={trace} color="#fff7e7" width={1.6} at={1140} ms={635} />
    <Check x={142} y={116} at={1650} />
  </>;
}
