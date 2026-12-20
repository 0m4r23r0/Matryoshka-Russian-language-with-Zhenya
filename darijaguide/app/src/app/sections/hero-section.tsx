import TextLink, { type TextLinkData } from "../components/text-link";
import { TextLink_styles } from "../_styles";
const TextLink_data: TextLinkData[] = [
    { ariaLabel: "Hear Salma say Kidayr labas? (How are you?)", label: "Kidayr labas?", text: "How are you?" },
    { ariaLabel: "Hear Salma say Bch7al hadchi? (How much is this?)", label: "Bch7al hadchi?", text: "How much is this?" },
    { ariaLabel: "Hear Salma say Bnin bzzaf (It was delicious)", label: "Bnin bzzaf", text: "It was delicious" }
];
/** Hero section — the page's lead block. */
export default function HeroSection({ textLinkData = TextLink_data } = {}) {
  return (
    <header className="block pt-16 pb-11 max-lg:pt-14 max-lg:pb-9" style={{ backgroundImage: "radial-gradient(120% 90% at 85% 10%, var(--clr-4) 0%, var(--background) 55%)" }}>
      <div className="grid max-w-295 mx-auto px-8 items-center gap-9 grid-cols-[594px_486px] max-md:px-5 max-lg:gap-7 max-lg:grid-cols-1">
        <div className="block">
          <span className="inline-block mb-3 text-muted-foreground text-xs font-extrabold leading-[1.25rem] tracking-[1.68px] uppercase">
            Free audio pack
          </span>
          <h1 className="block mb-5.5 text-[4.25rem] font-extrabold leading-[4.3125rem] tracking-[-2.38px] text-balance max-md:text-[2.5rem] max-md:leading-[2.5625rem] max-md:tracking-[-1.4px] md:max-lg:text-[2.6875rem] md:max-lg:leading-[2.75rem] md:max-lg:tracking-[-1.51px]" data-component="heading">
            {"22 Darija phrases, "}
            <em className="inline italic">
              in my voice.
            </em>
          </h1>
          <p className="w-full max-w-130 block mb-7 text-muted-foreground text-xl leading-8 max-lg:text-lg max-lg:leading-[1.8125rem]">
            Two from every section of my app: greetings, taxis, food, the souk and more. Normal speed and slow, so you really hear it.
          </p>
          <form className="w-full max-w-130 flex flex-wrap gap-2.5">
            <label className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)] cursor-default" htmlFor="sp-email-top">
              Your email
            </label>
            <input className="w-[19.1875rem] h-14 border border-solid border-color-002 block min-w-0 py-3.5 px-5 rounded-[999px] grow basis-[230px] overflow-clip text-base leading-[1.625rem] bg-surface-2 cursor-text max-md:w-[20.9375rem] focus:border-foreground focus:shadow-[var(--clr-14)_0px_0px_0px_3px]" data-ditto-id="style-sp-email-top" data-component="input" id="sp-email-top" placeholder="your@email.com" type="email" value="" />
            <button className="w-[12.6875rem] flex py-3.5 px-6.5 rounded-[999px] justify-center items-center shrink-0 gap-2 text-background text-[0.9375rem] font-bold leading-4.5 text-center whitespace-nowrap text-nowrap bg-foreground shadow-[var(--clr-2)_0px_1px_0px_0px_inset,var(--clr-3)_0px_4px_0px_0px,var(--color-002)_0px_10px_22px_0px] cursor-pointer max-md:w-[20.9375rem] hover:bg-clr-13 hover:shadow-[var(--clr-2)_0px_1px_0px_0px_inset,var(--clr-3)_0px_6px_0px_0px,var(--color-002)_0px_16px_28px_0px] hover:transform-[matrix(1,0,0,1,0,-2)]" data-component="button" type="submit">
              Unlock all 22 phrases
            </button>
            <p className="block mt-1.5 basis-full text-muted-foreground text-[0.8125rem] leading-[1.375rem]">
              Free. I’ll also send you a few short Darija tips by email. Unsubscribe any time.
            </p>
          </form>
        </div>
        <div className="h-155 grid relative items-center justify-items-center grid-cols-[minmax(0,_1fr)] max-lg:h-125">
          <div className="w-[55.5%] h-140 border-[10px] border-solid border-border block relative rounded-[44px] overflow-hidden bg-background shadow-[var(--clr-5)_0px_40px_80px_0px] max-md:w-[68.5%] max-md:h-117.5 max-md:border-8 max-md:rounded-[38px] md:max-lg:w-[38.5%]">
            <img className="w-full h-135 block max-w-full overflow-clip object-cover object-[50%_0%] aspect-[auto_540/1168] align-middle text-clr-6 max-md:h-113.5" data-component="image" alt="The darijaguide app on a phone: greetings with Play and Slow buttons" height="1168" sizes="270px" src="/assets/cloned/images/b9060d0e45c7.jpg" srcSet="/assets/cloned/images/74acbfd3a92e.jpg 32w, /assets/cloned/images/27da2af536bc.jpg 48w, /assets/cloned/images/edf195446d5f.jpg 64w, /assets/cloned/images/a1bbae6ad8c3.jpg 96w, /assets/cloned/images/93311b2ba06d.jpg 128w, /assets/cloned/images/33e036caaf85.jpg 256w, /assets/cloned/images/bf6e3dc44015.webp 384w, /assets/cloned/images/d48828e531ac.jpg 640w, /assets/cloned/images/5669d61f40c7.jpg 750w, /assets/cloned/images/5c464c7f211a.jpg 828w, /assets/cloned/images/88f818151a45.jpg 1080w, /assets/cloned/images/8a89879c575a.jpg 1200w, /assets/cloned/images/aa601745afc2.jpg 1920w, /assets/cloned/images/a9efb7689ddb.jpg 2048w, /assets/cloned/images/b9060d0e45c7.jpg 3840w" width="540" />
          </div>
          {textLinkData.map((d, i) => <TextLink key={i} d={d} styles={TextLink_styles[i]} />)}
          <p className="h-[1.3375rem] block absolute -bottom-1.5 inset-x-0 min-w-0 text-muted-foreground text-[0.8125rem] font-bold leading-[1.375rem] text-center">
            Tap a bubble to hear my voice
          </p>
        </div>
      </div>
    </header>
  );
}
