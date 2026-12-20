import FeatureGridItem from "../components/feature-grid-item";
import { features as featuresContent } from "../content";
/** Feature Grid section. */
export default function FeatureGridSection({ features = featuresContent } = {}) {
  return (
    <section className="block pt-10 pb-22 max-md:pb-16" id="pack">
      <div className="block max-w-295 mx-auto px-8 max-md:px-5">
        <div className="w-190 h-[5.1875rem] border border-solid border-primary block sticky top-19 z-5 max-w-190 mb-5.5 mx-44.5 pt-3 pb-3.5 px-4 rounded-[20px] bg-clr-7 shadow-[var(--clr-8)_0px_10px_28px_0px] max-md:w-[20.9375rem] max-lg:mx-0 md:max-lg:w-176" aria-live="polite" role="status">
          <div className="flex mb-2 justify-between items-center gap-3">
            <span className="block text-[0.9375rem] font-semibold leading-[1.5625rem]">
              {"🎧 You’ve heard "}
              <b className="inline font-extrabold">
                0
              </b>
              {" of 22"}
            </span>
            <button className="block py-2 px-3.5 rounded-[999px] text-background text-sm font-extrabold leading-[1.4375rem] text-center whitespace-nowrap text-nowrap bg-foreground cursor-pointer" data-component="button" type="button">
              🔓 Unlock all
            </button>
          </div>
          <div className="h-2 block rounded-[999px] overflow-hidden bg-surface" aria-hidden="true">
            <span className="w-0 h-2 block rounded-[999px]" style={{ backgroundImage: "linear-gradient(90deg, var(--accent), var(--color-001))" }} />
          </div>
        </div>
        <div className="w-full grid gap-4.5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {features.map((d) => <FeatureGridItem key={d.variant} d={d} />)}
        </div>
        <div className="block max-w-160 mt-11 mx-auto py-9.5 px-5.5 rounded-[28px] text-background text-center bg-foreground" id="unlock">
          <h2 className="block mb-2 text-4xl font-extrabold leading-[2.5rem] tracking-[-1.26px] text-balance max-lg:text-[1.625rem] max-lg:leading-[1.8125rem] max-lg:tracking-[-0.91px]" data-component="heading">
            Unlock the other 20
          </h2>
          <p className="block mb-5 text-clr-9">
            Pop in your email and every phrase opens up, right here.
          </p>
          <form className="flex max-w-130 mx-auto flex-wrap justify-center gap-2.5">
            <label className="w-px h-px block absolute min-w-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)] cursor-default" htmlFor="sp-email-bottom">
              Your email
            </label>
            <input className="w-[19.1875rem] h-14 border border-solid border-clr-6 block min-w-0 py-3.5 px-5 rounded-[999px] grow basis-[230px] overflow-clip text-foreground text-base leading-[1.625rem] text-start bg-surface-2 cursor-text max-md:w-[18.1875rem] focus:shadow-[var(--clr-14)_0px_0px_0px_3px]" data-ditto-id="style-sp-email-bottom" data-component="input" id="sp-email-bottom" placeholder="your@email.com" type="email" value="" />
            <button className="w-[12.6875rem] flex py-3.5 px-6.5 rounded-[999px] justify-center items-center shrink-0 gap-2 text-foreground text-[0.9375rem] font-bold leading-4.5 whitespace-nowrap text-nowrap bg-accent shadow-[var(--color-001)_0px_4px_0px_0px] cursor-pointer max-md:w-[18.1875rem] hover:transform-[matrix(1,0,0,1,0,-2)]" data-component="button" type="submit">
              Unlock all 22 phrases
            </button>
            <p className="block mt-1.5 basis-full text-clr-10 text-[0.8125rem] leading-[1.375rem]">
              Free. I’ll also send you a few short Darija tips by email. Unsubscribe any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
