// Delay WebGL context creation and its intro until the underlying hero is
// decoded. Only the two canvas effects depend on this, never page content.
export function afterHeroImage(canvas: HTMLCanvasElement, start: () => void | (() => void)) {
  const image = canvas.closest("section, header")?.querySelector("img[data-site-image]");
  if (!image || image.hasAttribute("data-decoded")) return start();

  let dispose: void | (() => void);
  const ready = () => { dispose = start(); };
  image.addEventListener("artready", ready, { once: true });
  return () => {
    image.removeEventListener("artready", ready);
    dispose?.();
  };
}
