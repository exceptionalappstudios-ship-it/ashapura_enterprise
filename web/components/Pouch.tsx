import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Product } from '@/lib/site';
import { url } from '@/lib/helpers';

// Images are served from docs/assets (web/public/assets links there)
const IMG = path.join(process.cwd(), 'public', 'assets', 'img');
const has = (...p: string[]) => existsSync(path.join(IMG, ...p));

const prod = (slug: string, w: number) => url(`assets/img/products/${slug}-${w}.webp`);
const srcSet = (slug: string) =>
  [360, 480, 640, 900].filter((w) => w === 480 || w === 900 || has('products', `${slug}-${w}.webp`)).map((w) => `${prod(slug, w)} ${w}w`).join(', ');

type Opts = { className?: string; sizes?: string; eager?: boolean; alt?: string };

/** Real pack shot of a product */
export function Pouch({ p, className, sizes = '(max-width: 700px) 70vw, 420px', eager, alt }: Opts & { p: Product }) {
  return (
    <img
      className={className}
      src={prod(p.slug, 900)}
      srcSet={srcSet(p.slug)}
      sizes={sizes}
      width={900}
      height={Math.round((900 * 1511) / 990)}
      alt={alt ?? `AE Foods Instant ${p.name} pouch`}
      {...(eager ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      decoding="async"
    />
  );
}

/** Glass of the finished shake, if a photo exists */
export function Glass({ p, className, sizes = '(max-width: 700px) 50vw, 360px', eager }: Opts & { p: Product }) {
  if (!has('scenes', `glass-${p.slug}-900.webp`)) return null;
  const sc = (w: number) => url(`assets/img/scenes/glass-${p.slug}-${w}.webp`);
  return (
    <img
      className={className}
      src={sc(900)}
      srcSet={`${sc(480)} 480w, ${sc(900)} 900w`}
      sizes={sizes}
      width={900}
      height={1355}
      alt={`${p.short} made with AE Foods premix`}
      {...(eager ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      decoding="async"
    />
  );
}

/** Wide scene photo with 800/1600 sources */
export function Photo({ name, alt = '', className, sizes = '100vw' }: { name: string; alt?: string; className?: string; sizes?: string }) {
  if (!has('scenes', `${name}-1600.webp`)) return null;
  const sc = (w: number) => url(`assets/img/scenes/${name}-${w}.webp`);
  return <img className={className} src={sc(1600)} srcSet={`${sc(800)} 800w, ${sc(1600)} 1600w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" />;
}

export const hasScene = (n: string) => has('scenes', n);
export const countFrames = (dir: string) => {
  const d = path.join(IMG, dir, 'd');
  return existsSync(d) ? readdirSync(d).filter((f: string) => f.endsWith('.webp')).length : 0;
};
