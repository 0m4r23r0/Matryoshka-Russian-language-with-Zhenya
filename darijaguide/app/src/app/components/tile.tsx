import type { TileStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type TileData = {
  text: string;
  text2: string;
};
/** A content tile. */
export default function Tile({ d, styles }: { d: TileData; styles: TileStyles }) {
  return (
    <span className={cn("block text-[1.625rem] font-extrabold leading-[2.6875rem] tracking-[-0.52px]", styles.className)}>
      {d.text}
      <em className="inline ml-2.5 text-muted-foreground text-sm font-bold leading-[1.4375rem] tracking-[normal]">
        {d.text2}
      </em>
    </span>
  );
}
