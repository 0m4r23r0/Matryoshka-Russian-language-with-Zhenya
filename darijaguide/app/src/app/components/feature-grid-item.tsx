export type FeatureGridItemData = {
  variant: string;
  title: string;
  description?: string;
  stat: string;
};
/** feature grid item component. */
export default function FeatureGridItem({ d }: { d: FeatureGridItemData }) {
  switch (d.variant) {
    case "greetings-essentials":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2 hover:shadow-[var(--clr-8)_0px_12.9456px_31.4394px_0px] focus:shadow-[var(--clr-15)_0px_0.207263px_0.503353px_0px]">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              2 of 34
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  How are you?
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px]">
                  Kidayr labas?
                </span>
                <span className="block mt-0.5 text-muted-foreground text-[0.8125rem] leading-[1.375rem]">
                  {"to a woman: "}
                  <b className="inline font-bold">
                    {d.description}
                  </b>
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-accent cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Play: Kidayr labas?" aria-pressed="false" type="button">
                  ▶
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Slow: Kidayr labas?" aria-pressed="false" type="button">
                  🐢
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-accent cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Play: Kidayra labas?" aria-pressed="false" type="button">
                  ▶
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Slow: Kidayra labas?" aria-pressed="false" type="button">
                  🐢
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Please
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px]">
                  3afak
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-accent cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Play: 3afak" aria-pressed="false" type="button">
                  ▶
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.9375rem] leading-[1.5625rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Slow: 3afak" aria-pressed="false" type="button">
                  🐢
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "getting-around":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2 hover:shadow-[var(--clr-8)_0px_12.9485px_31.4463px_0px] focus:shadow-[var(--clr-15)_0px_0.446556px_1.08449px_0px]">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 31
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Is it far?
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Wach b3id?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach b3id?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach b3id?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  W9ef hna 3afak
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="W9ef hna 3afak: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="W9ef hna 3afak: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "at-the-restaurant":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 31
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem] whitespace-nowrap">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Bnin bzzaf
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Bnin bzzaf: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Bnin bzzaf: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  The bill, please
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  L7ssab 3afak
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="L7ssab 3afak: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="L7ssab 3afak: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "at-the-hotel":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 13
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  3ndi réservation
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="3ndi réservation: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="3ndi réservation: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Is there Wi-Fi?
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Wach kayn l wifi?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach kayn l wifi?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach kayn l wifi?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "shopping-souks":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 23
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  How much is this?
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Bch7al hadchi?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Bch7al hadchi?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Bch7al hadchi?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem] whitespace-nowrap">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Ghali bzzaf!
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Ghali bzzaf!: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Ghali bzzaf!: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "emergencies-health":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 28
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  I need help
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Khassni lm3awna
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Khassni lm3awna: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Khassni lm3awna: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem] whitespace-nowrap">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Fin kayn sbitar?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayn sbitar?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayn sbitar?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "useful-places":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 12
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Fin kayna toilette?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayna toilette?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayna toilette?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Where is the hammam?
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  Fin kayn l7ammam?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayn l7ammam?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Fin kayn l7ammam?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "culture-local-tips":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 11
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Wach n9der nsewwer?
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach n9der nsewwer?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Wach n9der nsewwer?: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  I love your culture
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)] whitespace-nowrap">
                  3jbatni t9aftkom
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="3jbatni t9aftkom: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="3jbatni t9aftkom: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "local-expressions":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 10
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem] whitespace-nowrap">
                  Okay / Done / Enough
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Safi
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Safi: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Safi: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem] whitespace-nowrap">
                  {d.description}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Ma 3lich
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Ma 3lich: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Ma 3lich: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "numbers":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 33
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  {d.stat}
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  Mya
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Mya: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Mya: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  25 dirhams
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  {d.description}
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Khamsa w 3echrin derhem: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="Khamsa w 3echrin derhem: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    case "mini-dictionary":
      return (
        <article className="border border-solid border-primary block pt-5 pb-2 px-5 rounded-3xl bg-surface-2">
          <header className="flex mb-1.5 justify-between items-baseline gap-3">
            <h2 className="block font-extrabold leading-[1.25rem] tracking-[-0.17px]" data-component="heading">
              {d.title}
            </h2>
            <span className="block text-color-001 text-xs font-bold leading-[1.25rem] whitespace-nowrap text-nowrap">
              🔒 2 of 94
            </span>
          </header>
          <ul className="block [list-style-type:none] list-outside">
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Family
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  L3a2ila
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="L3a2ila: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="L3a2ila: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
            <li className="border-t border-solid border-t-primary flex -mx-2.5 py-3 px-2.5 rounded-[14px] justify-between items-center gap-3">
              <div className="flex min-w-0 flex-col">
                <span className="block text-muted-foreground text-sm leading-[1.4375rem]">
                  Coffee
                </span>
                <span className="block text-[1.1875rem] font-extrabold leading-[1.9375rem] tracking-[-0.19px] [filter:blur(5px)]">
                  9hwa
                </span>
              </div>
              <div className="flex max-w-24 flex-wrap justify-end shrink-0 gap-1.5">
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="9hwa: locked, enter your email to unlock" type="button">
                  🔒
                </button>
                <button className="w-11 h-11 grid rounded-[50%] items-center justify-items-center text-[0.8125rem] leading-[1.375rem] text-center bg-surface cursor-pointer grid-cols-[minmax(0,_1fr)] hover:transform-[matrix(1,0,0,1,0,-1)]" data-component="button" aria-label="9hwa: locked, enter your email to unlock" type="button">
                  🔒
                </button>
              </div>
            </li>
          </ul>
        </article>
      );
    default:
      return null;
  }
}
