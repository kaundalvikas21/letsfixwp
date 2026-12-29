import { duration } from "@/components/motion/tokens";

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));
const maxBend = 8; // percentage of the frame width

// Native range input owns mouse, touch and keyboard. Only the visual response
// runs on animation frames, so dragging never re-renders either view.
export function attachComparison(figure: HTMLElement) {
  const frame = figure.querySelector<HTMLElement>(":scope > div")!;
  const range = frame.querySelector<HTMLInputElement>(":scope > input")!;
  const buttons = figure.querySelectorAll(":scope > figcaption > button");
  const before = frame.querySelector<HTMLElement>(':scope > div > [data-view="before"]')!;
  const after = frame.querySelector<HTMLElement>(':scope > div > [data-view="after"]')!;
  const handle = frame.querySelector<HTMLElement>(":scope > [data-handle]")!;
  const svg = frame.querySelector<SVGSVGElement>(":scope > svg")!;
  const divider = svg.querySelector<SVGPathElement>("[data-divider]")!;
  const clips = svg.querySelectorAll("clipPath path");
  const filter = svg.querySelector("filter")!;
  const blur = filter.querySelector("feGaussianBlur")!;
  const offsets = filter.querySelectorAll("feOffset");
  const dots = frame.querySelectorAll<HTMLElement>(":scope > [data-dots] i");
  const flights: Animation[] = [];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = frame.clientWidth;
  let height = frame.clientHeight;
  let position = range.valueAsNumber;
  let bend = 0;
  let shift = 0;
  let lastTime = 0;
  let raf = 0;
  let dot = 0;
  let distance = 0;
  let pointer: number | null = null;
  let touch: { x: number; y: number; value: number; dragging: boolean } | null = null;
  let moving: HTMLElement | null = null;
  let sweep: { from: number; time: number } | null = null;

  // The browser can change the range before it recognises a page scroll.
  // Frames still settling from a previous drag must ignore that tentative value.
  function currentValue() {
    return touch && !touch.dragging ? touch.value : range.valueAsNumber;
  }

  function slide(amount: number) {
    const view = amount > 0 ? after : amount < 0 ? before : null;
    if (moving !== view) {
      if (moving) {
        moving.style.transform = "";
        moving.style.filter = "";
      }
      moving = view;
      if (moving) moving.style.filter = `url(#${filter.id})`;
    }
    if (!view) return;
    const px = amount * Math.min(1, width / 550);
    view.style.transform = `translate3d(${px * 14}px,0,0)`;
    blur.setAttribute("stdDeviation", `${(Math.abs(px) * 2.6).toFixed(1)} 0`);
    offsets[0].setAttribute("dx", (px * 3.5).toFixed(1));
    offsets[1].setAttribute("dx", (-px * 3.5).toFixed(1));
  }

  function spray(delta: number, bend: number) {
    // Emit by distance travelled, so 120 Hz screens don't double the density.
    distance += Math.abs(delta) * width / 100;
    const count = Math.min(6, Math.floor(distance / 7));
    distance %= 7;
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const x = (position - bend * (2 * t - 1) ** 2) * width / 100;
      const y = t * height;
      const dx = -Math.sign(delta) * (10 + Math.random() * Math.min(70, width * .12));
      const dy = (Math.random() - .5) * 64;
      const size = .5 + Math.random() * .95;
      const slot = dot++ % dots.length;
      flights[slot]?.cancel();
      flights[slot] = dots[slot].animate([
        { transform: `translate(${x}px,${y}px) scale(${size})`, opacity: 1 },
        { transform: `translate(${x + dx}px,${y + dy}px) scale(.15)`, opacity: 0 },
      ], { duration: 220 + Math.random() * 180, easing: "ease-out" });
    }
  }

  function placeHandle() {
    const limit = Math.max(0, width / 2 - 22);
    const x = clamp((position - 50) * width / 100, -limit, limit);
    handle.style.transform = `translateX(${x}px)`;
  }

  function paint(delta = 0) {
    // A quadratic's midpoint stays exactly on the handle. Both clips and
    // the visible stroke always share the same curve, even at the endpoints.
    const end = position - bend;
    const path = `M${end} 0 Q${position + bend} 50 ${end} 100`;
    divider.setAttribute("d", path);
    clips[0].setAttribute("d", path + " H0 V0 Z");
    clips[1].setAttribute("d", path + " H100 V0 Z");
    placeHandle();
    slide(shift * Math.min(1, position / maxBend, (100 - position) / maxBend));
    if (delta && bend && !sweep) spray(delta, bend);
  }

  function tick(now: number) {
    raf = 0;
    const dt = clamp(now - lastTime, 4, 48);
    lastTime = now;
    const previous = position;
    position = currentValue();
    if (sweep) {
      const t = clamp((now - sweep.time) / (duration.smallUi * 1000), 0, 1);
      position += (sweep.from - position) * (1 - t) ** 3;
      if (t === 1) sweep = null;
    }
    const delta = position - previous;
    // The center tracks the pointer directly. The ends follow from their
    // previous position, so a skipped input frame can't reverse the curve.
    // Leave room for the translated view near the edges.
    const limit = Math.min(maxBend, .6 * Math.min(position, 100 - position));
    bend = clamp((bend + delta) * Math.exp(-dt / 76), -limit, limit);
    if (Math.abs(bend) < .01) bend = 0;

    // Smooth the image effects separately. Ignore tiny corrections so they
    // don't flicker between the two views when the pointer is nearly still.
    const target = Math.sign(bend) * Math.max(0, Math.abs(bend) - .4) / (maxBend - .4);
    shift += (target - shift) * (1 - Math.exp(-dt / 36));
    if (!target && Math.abs(shift) < .01) shift = 0;
    paint(delta);
    if (sweep || bend || shift) raf = requestAnimationFrame(tick);
  }

  function settle() {
    cancelAnimationFrame(raf);
    raf = bend = shift = distance = 0;
    sweep = null;
    position = currentValue();
    flights.forEach(a => a.cancel());
    paint();
  }

  function update() {
    const value = currentValue();
    const percent = Math.round(value);
    range.setAttribute("aria-valuetext", `${buttons[0].textContent} ${percent}%, ${buttons[1].textContent} ${100 - percent}%`);
    buttons[0].setAttribute("aria-pressed", String(value === 100));
    buttons[1].setAttribute("aria-pressed", String(value === 0));
    if (reduced.matches || (!sweep && pointer === null)) return settle();
    if (!raf) {
      lastTime = performance.now() - 16;
      raf = requestAnimationFrame(tick);
    }
  }

  function input() {
    if (touch && !touch.dragging) return;
    sweep = null;
    update();
  }
  // A native range can jump to the first touch before the browser decides
  // whether this is a horizontal drag, a tap or a vertical page scroll.
  function begin(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    if (event.pointerType === "touch") {
      touch = { x: event.clientX, y: event.clientY, value: range.valueAsNumber, dragging: false };
    }
  }
  function move(event: PointerEvent) {
    if (!touch || touch.dragging || event.pointerId !== pointer) return;
    const dx = Math.abs(event.clientX - touch.x);
    if (dx < 12 || dx <= Math.abs(event.clientY - touch.y)) return;
    // Keep the starting value until release. A sideways wobble can still
    // turn into a page scroll, which cancels the pointer.
    touch.dragging = true;
    input();
  }
  function end(event: PointerEvent | FocusEvent) {
    if ("pointerId" in event && event.pointerId !== pointer) return;
    pointer = null;
    if (touch) {
      const { value, dragging } = touch;
      touch = null;
      if (event.type !== "pointerup") {
        range.valueAsNumber = value;
        // An undecided touch never changed the view. Let its existing motion finish.
        if (dragging) input();
      } else if (!dragging) {
        input();
      }
    }
  }
  function select(event: Event) {
    range.valueAsNumber = event.currentTarget === buttons[0] ? 100 : 0;
    sweep = { from: position, time: performance.now() };
    update();
  }

  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    placeHandle();
  });
  resize.observe(frame);
  reduced.addEventListener("change", settle);
  range.addEventListener("pointerdown", begin);
  range.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  window.addEventListener("blur", end);
  range.addEventListener("input", input);
  buttons.forEach(button => button.addEventListener("click", select));
  update();
  return () => {
    resize.disconnect();
    reduced.removeEventListener("change", settle);
    range.removeEventListener("pointerdown", begin);
    range.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
    window.removeEventListener("blur", end);
    range.removeEventListener("input", input);
    buttons.forEach(button => button.removeEventListener("click", select));
    settle();
  };
}
