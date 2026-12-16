import { Heading, Reveal } from "@/components/Reveal";
import Steps from "@/components/Steps";
import { questions } from "@/lib/site";

export default function HowItWorks() {
  return (
    <section id="how" className="bg-white px-gut py-section">
      <Heading lines={["You talk.", "We do the rest."]} />
      <Steps />
      <Reveal className="mt-[clamp(72px,9vw,150px)] ml-auto w-full max-w-[860px]">
        {questions.map(({ q, a }, i) => (
          <details key={q} open={i === 0} className="group border-t border-ink/13 last:border-b">
            <summary className="flex cursor-pointer list-none justify-between gap-5 py-6 text-[clamp(18px,1.55vw,25px)] leading-[1.3] font-[620] tracking-[-.02em]">
              {q}
              <span aria-hidden="true" className="relative mt-[.3em] size-[18px] flex-none transition-[rotate] duration-400 ease-glide group-open:rotate-135">
                <i className="absolute inset-x-0 top-2 h-0.5 bg-current" />
                <i className="absolute inset-y-0 left-2 w-0.5 bg-current" />
              </span>
            </summary>
            <p className="max-w-[60ch] pb-7 text-soft desk:pr-12">{a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
