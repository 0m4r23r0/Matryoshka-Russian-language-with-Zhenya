import ListRow2 from "../components/list-row2";
import ListRow3 from "../components/list-row3";
import { ListRow2_styles, ListRow3_styles } from "../_styles";
import { listRow2Data as listRow2DataContent, listRow3Data as listRow3DataContent } from "../content";
/** Site footer. */
export default function Footer({ listRow2Data = listRow2DataContent, listRow3Data = listRow3DataContent } = {}) {
  return (
    <footer className="block pt-20 pb-10 bg-background">
      <div className="block max-w-295 mx-auto px-8 max-md:px-5">
        <div className="grid mb-14 pt-4 gap-10 grid-cols-[2fr_1fr_1fr_1fr] max-md:grid-cols-1">
          <div className="block">
            <a className="h-7.5 block mb-4 text-3xl font-extrabold leading-7.5 tracking-[-1.2px] cursor-pointer" data-component="link" href="/">
              darijaguide
              <span className="inline text-accent">
                .
              </span>
            </a>
            <p className="w-full max-w-70 block text-muted-foreground text-[0.9375rem] leading-[1.625rem]">
              I teach people, not phrases. Native Darija, made in Morocco.
            </p>
          </div>
          <div className="block">
            <h4 className="block mb-4 text-[0.625rem] font-semibold leading-[0.75rem] tracking-[2.2px] uppercase" data-component="heading">
              The Site
            </h4>
            <ul className="block [list-style-type:none] list-outside">
              {listRow2Data.map((d, i) => <ListRow2 key={i} d={d} styles={ListRow2_styles[i]} />)}
            </ul>
          </div>
          <div className="block">
            <h4 className="block mb-4 text-[0.625rem] font-semibold leading-[0.75rem] tracking-[2.2px] uppercase" data-component="heading">
              Get in touch
            </h4>
            <ul className="block [list-style-type:none] list-outside">
              <li className="list-item mb-2.5">
                <a className="inline text-muted-foreground text-sm leading-[1.4375rem] cursor-pointer hover:border-foreground hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)]" data-component="link" href="/book">
                  Free intro
                </a>
              </li>
              <li className="list-item">
                <a className="inline text-muted-foreground text-sm leading-[1.4375rem] cursor-pointer hover:border-foreground hover:text-foreground hover:outline-foreground hover:[text-decoration-color:var(--foreground)]" data-component="link" href="mailto:darijaguide@gmail.com">
                  darijaguide@gmail.com
                </a>
              </li>
            </ul>
          </div>
          <div className="block">
            <h4 className="block mb-4 text-[0.625rem] font-semibold leading-[0.75rem] tracking-[2.2px] uppercase" data-component="heading">
              Follow
            </h4>
            <ul className="block [list-style-type:none] list-outside">
              {listRow3Data.map((d, i) => <ListRow3 key={i} d={d} styles={ListRow3_styles[i]} />)}
            </ul>
          </div>
        </div>
        <div className="border-t border-solid border-t-primary flex pt-7 flex-wrap justify-between gap-3 text-muted-foreground text-[0.6875rem] font-semibold leading-[1.125rem] tracking-[1.32px] uppercase">
          <span className="block">
            © darijaguide 2026 · Made in Morocco.
          </span>
        </div>
      </div>
    </footer>
  );
}
