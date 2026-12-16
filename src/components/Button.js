import { site } from "@/lib/site";

const sizes = {
  small: "rounded-[11px] px-[17px] py-[11px] text-[15px]",
  normal: "rounded-[14px] px-[26px] py-[17px]",
  big: "rounded-[17px] px-[34px] py-[22px] text-[clamp(18px,1.5vw,24px)]",
};
const tones = {
  brand: "bg-brand text-white hover:bg-brand-deep",
  ink: "bg-ink text-white hover:bg-brand-deep",
  white: "bg-white text-ink hover:bg-sky",
};

export default function Button({ size = "normal", tone = "brand", children = "Send your recording", ...rest }) {
  return (
    <a
      href={site.contactUrl || "#contact"}
      className={`inline-block font-semibold tracking-[-.015em] whitespace-nowrap transition duration-300 ease-glide font-stretch-[118%] hover:-translate-y-0.5 active:scale-[.97] ${sizes[size]} ${tones[tone]}`}
      {...rest}
    >
      {children}
    </a>
  );
}
