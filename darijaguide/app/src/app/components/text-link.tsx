import type { TextLinkStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TextLinkData = {
  ariaLabel: string;
  label: string;
  text: string;
};
/** A text link. */
export default function TextLink({ d, styles }: { d: TextLinkData; styles: TextLinkStyles }) {
  return (
    <button className={cn("h-[3.8rem] flex absolute min-w-0 py-3 pr-4 pl-3 rounded-[18px] items-center gap-2.5 text-base font-extrabold leading-[1.1875rem] text-left [font-feature-settings:normal] bg-surface-2 shadow-[var(--primary)_0px_16px_36px_0px] [animation-name:hm-float] [animation-duration:6s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] cursor-pointer", styles.className)} data-component="button" aria-label={d.ariaLabel} aria-pressed="false" type="button">
      <span className="w-8.5 h-8.5 grid rounded-[50%] items-center shrink-0 justify-items-center text-background text-[0.6875rem] leading-[0.8125rem] bg-foreground grid-cols-[minmax(0,_1fr)]" aria-hidden="true">
        ▶
      </span>
      <span className="block">
        {d.label}
        <small className={cn("block mt-0.5 text-muted-foreground text-[0.8125rem] font-semibold leading-[1rem]", styles.className2)}>
          {d.text}
        </small>
      </span>
    </button>
  );
}
