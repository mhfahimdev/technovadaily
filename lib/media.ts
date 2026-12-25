import type { ArticleImage } from "./articles";

export function external(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch { return undefined; }
  return undefined;
}

export function frame(image?: ArticleImage, wide = true) {
  if (!image?.url?.startsWith("https://cdn.sanity.io/images/") || !image.width || !image.height) return;
  const {width, height, crop, hotspot} = image;
  let x = Math.round(width * (crop?.left || 0));
  let y = Math.round(height * (crop?.top || 0));
  let w = width - x - Math.round(width * (crop?.right || 0));
  let h = height - y - Math.round(height * (crop?.bottom || 0));
  if (wide) {
    const cw = Math.min(w, Math.round(h * 16 / 9));
    const ch = Math.min(h, Math.round(w * 9 / 16));
    x = Math.max(x, Math.min(x+w-cw, Math.round((hotspot?.x ?? .5)*width - cw/2)));
    y = Math.max(y, Math.min(y+h-ch, Math.round((hotspot?.y ?? .5)*height - ch/2)));
    w = cw;
    h = ch;
  }
  if (w < 1 || h < 1) return;
  return {src: image.url + "?rect=" + [x,y,w,h].join(",") + "&w=" + Math.min(w,1920) + "&fit=max", width:w, height:h};
}
