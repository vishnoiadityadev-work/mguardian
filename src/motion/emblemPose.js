const clamp = value => Math.min(1, Math.max(0, value));
const blend = (a, b, by) => a + (b - a) * by;
const ease = (start, end, value) => {
  const t = clamp((value - start) / Math.max(1, end - start));
  return t * t * (3 - 2 * t);
};

export function emblemPose({ scrollY, viewportHeight, headerHeight, servicesTop, productsTop, productsEnd }) {
  const y = Math.max(0, scrollY);
  const view = Math.max(1, viewportHeight - headerHeight);
  const enter = top => ease(top - headerHeight - .88 * view, top - headerHeight - .24 * view, y);
  const services = enter(servicesTop);
  const products = enter(productsTop);
  const recede = ease(0, .62 * view, y);
  const fade = 1 - ease(productsEnd - headerHeight - .78 * view, productsEnd - headerHeight - .18 * view, y);
  return {
    chapter: products >= .5 ? 'products' : services >= .5 ? 'services' : 'home',
    yaw: blend(blend(.43 + .17 * recede, -.82, services), .18, products),
    rise: blend(blend(0, .31, services), -.16, products),
    height: blend(blend(.52, .38, services), .48, products),
    light: services + products,
    recede,
    opacity: fade,
  };
}

export function inFramePose(rect, viewportHeight, headerHeight) {
  if (rect.bottom <= headerHeight || rect.top >= viewportHeight || rect.height <= 0) return null;
  const local = clamp((viewportHeight - rect.top) / Math.max(1, viewportHeight - headerHeight + rect.height));
  return .56 * local - .17;
}
