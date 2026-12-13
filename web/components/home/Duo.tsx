import type { Product } from '@/lib/site';
import { cx } from '@/lib/helpers';
import { Glass, Pouch, hasScene } from '../Pouch';

/** Glass of the shake next to its real pouch, used on the flavour wheel */
export default function Duo({ p, sizes }: { p: Product; sizes: string }) {
  const glass = hasScene(`glass-${p.slug}-900.webp`);
  return (
    <div className="fw-duo relative aspect-[1/1.08] w-full transition-transform duration-1000 ease-wheel group-data-active/fw:animate-float motion-reduce:transition-none">
      <Pouch
        p={p}
        sizes={sizes}
        alt={`AE Foods ${p.name} pouch`}
        className={cx(
          'absolute z-1 origin-bottom drop-shadow-[0_30px_34px_rgba(0,0,0,.35)] [transition:transform_.9s_var(--ease-brand),opacity_.6s_var(--ease-brand)]',
          glass ? 'bottom-[6%] left-0 w-[56%] [transform:rotate(-7deg)]' : 'bottom-0 left-1/2 w-[68%] [transform:translateX(-50%)_rotate(-3deg)]',
        )}
      />
      <Glass
        p={p}
        sizes={sizes}
        className="absolute -right-[4%] bottom-0 z-2 w-[66%] [transform:translateX(-30px)_scale(.9)] opacity-0 drop-shadow-[0_30px_30px_rgba(20,8,4,.3)] [transition:opacity_.6s_var(--ease-brand),transform_.8s_var(--ease-brand)] group-data-active/fw:[transform:none] group-data-active/fw:opacity-100"
      />
    </div>
  );
}
