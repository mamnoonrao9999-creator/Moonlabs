import Button from "@/components/Button";
import Timeline from "@/components/Timeline";

export default function Hero() {
  return (
    <section
      id="top"
      className="flex flex-col overflow-hidden bg-linear-to-b from-sky to-[#f1f5fc] to-80% px-gut pt-[88px] pb-[26px] desk:h-svh desk:max-h-[1180px] desk:min-h-[640px] desk:pt-[clamp(84px,12svh,130px)] desk:pb-[22px]"
    >
      <h1 className="-ml-[.04em] animate-enter text-[14.6vw] leading-none font-[640] tracking-[-.06em] [word-spacing:.05em] desk:text-[min(7.85vw,21svh)] desk:whitespace-nowrap">
        We cut the <span className="inline-block">boring parts.</span>
      </h1>
      <div className="mt-[18px] mb-[52px] flex animate-enter flex-col items-start gap-5 [animation-delay:80ms] desk:mt-[clamp(16px,2.6svh,30px)] desk:mb-[clamp(40px,5.6svh,58px)] desk:flex-row desk:items-end desk:justify-between desk:gap-8">
        <p className="max-w-[44ch] text-soft">
          Video editing for people who talk to camera. You send the recording. You get back a video people finish.
        </p>
        <Button />
      </div>
      <Timeline />
    </section>
  );
}
