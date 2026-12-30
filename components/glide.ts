/* One highlight that travels between items instead of blinking from one to the next.
   The parent has the class up-glide; its ::before is the highlight, placed from these
   variables. Until the first call the chosen item paints its own background, so
   nothing is missing without JavaScript. */
export function glideTo(item: HTMLElement | null | undefined) {
  const track = item?.parentElement;
  if (!item || !track) return;
  track.style.setProperty("--gx", `${item.offsetLeft}px`);
  track.style.setProperty("--gy", `${item.offsetTop}px`);
  track.style.setProperty("--gw", `${item.offsetWidth}px`);
  track.style.setProperty("--gh", `${item.offsetHeight}px`);
  track.dataset.glide = "on";
}
