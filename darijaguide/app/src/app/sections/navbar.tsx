import ListRow from "../components/list-row";
import { listRowData as listRowDataContent } from "../content";
/** Top navigation bar. */
export default function Navbar({ listRowData = listRowDataContent } = {}) {
  return (
    <nav className="h-[4.2375rem] border-b border-solid border-b-clr-0 block sticky top-0 z-50 bg-clr-1 [backdrop-filter:blur(12px)]" data-component="nav">
      <div className="flex max-w-295 mx-auto py-3.5 px-8 justify-between items-center max-md:px-5">
        <a className="h-6 block text-2xl font-extrabold leading-6 tracking-[-0.96px] cursor-pointer" data-component="link" href="/">
          darijaguide
          <span className="inline text-accent">
            .
          </span>
        </a>
        <ul className="flex items-center gap-8 [list-style-type:none] list-outside max-md:hidden">
          {listRowData.map((d, i) => <ListRow key={i} d={d} />)}
        </ul>
        <a className="h-[2.425rem] flex py-[0.6875rem] px-5 rounded-[999px] justify-center items-center gap-2 text-background text-sm font-bold leading-[1.0625rem] whitespace-nowrap text-nowrap bg-foreground shadow-[var(--clr-2)_0px_1px_0px_0px_inset,var(--clr-3)_0px_4px_0px_0px,var(--color-002)_0px_10px_22px_0px] cursor-pointer hover:bg-clr-13 hover:shadow-[var(--clr-2)_0px_1px_0px_0px_inset,var(--clr-3)_0px_6px_0px_0px,var(--color-002)_0px_16px_28px_0px] hover:transform-[matrix(1,0,0,1,0,-2)]" data-component="button" href="/book">
          Free intro
        </a>
      </div>
    </nav>
  );
}
