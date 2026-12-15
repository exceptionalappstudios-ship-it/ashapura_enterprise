import { url } from '@/lib/helpers';

/** Four numbered steps, each with a photo on top. Same height cards, titles kept to one line. */
export default function StepCards({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-2 max-sm:grid-cols-1">
      {steps.map(([t, d], i) => (
        <li key={t} className="reveal flex flex-col overflow-hidden rounded-xl border border-line bg-cream" style={{ '--i': i } as React.CSSProperties}>
          <div className="relative aspect-[4/3] overflow-hidden bg-cocoa">
            <img
              src={url(`assets/img/steps/step-${i + 1}-800.webp`)}
              srcSet={`${url(`assets/img/steps/step-${i + 1}-400.webp`)} 400w, ${url(`assets/img/steps/step-${i + 1}-800.webp`)} 800w`}
              sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 320px"
              width={800}
              height={600}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
            <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-cocoa font-display text-[1.3rem] text-caramel-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,.6)]">{i + 1}</span>
          </div>
          <div className="p-6 max-sm:p-5">
            <h3 className="text-[1.6rem] leading-none whitespace-nowrap uppercase">{t}</h3>
            <p className="mt-2.5 font-semibold text-muted-foreground">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
