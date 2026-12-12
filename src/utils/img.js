// public/ altındakı bu JPG-lərin yanında eyni adlı .webp var (scripts/to-webp.py yaradır).
// <img>-də yüngül WebP versiyası göstərilir; og:image və schema JPG olaraq qalır.
const WEBP_READY = /^\/(?:is-numuneleri\/|partners\/|blog_img_\d+\.jpg|smm-package-650\.jpg)/;

export const webp = (src) =>
  typeof src === 'string' && WEBP_READY.test(src) ? src.replace(/\.jpe?g(?=$|\?)/i, '.webp') : src;
