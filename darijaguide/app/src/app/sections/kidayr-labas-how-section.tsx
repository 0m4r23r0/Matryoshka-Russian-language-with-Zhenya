import Tile, { type TileData } from "../components/tile";
import { Tile_styles } from "../_styles";
const Tile_data: TileData[] = [
    { text: "Kidayr labas?", text2: "How are you?" },
    { text: "3afak", text2: "Please" },
    { text: "Wach b3id?", text2: "Is it far?" },
    { text: "W9ef hna 3afak", text2: "Stop here, please" },
    { text: "Bnin bzzaf", text2: "It was delicious" },
    { text: "L7ssab 3afak", text2: "The bill, please" },
    { text: "3ndi réservation", text2: "I have a reservation" },
    { text: "Wach kayn l wifi?", text2: "Is there Wi-Fi?" },
    { text: "Bch7al hadchi?", text2: "How much is this?" },
    { text: "Ghali bzzaf!", text2: "It's too expensive!" },
    { text: "Khassni lm3awna", text2: "I need help" },
    { text: "Fin kayn sbitar?", text2: "Where is the hospital?" },
    { text: "Fin kayna toilette?", text2: "Where is the toilet?" },
    { text: "Fin kayn l7ammam?", text2: "Where is the hammam?" },
    { text: "Wach n9der nsewwer?", text2: "Can I take a photo?" },
    { text: "3jbatni t9aftkom", text2: "I love your culture" },
    { text: "Safi", text2: "Okay / Done / Enough" },
    { text: "Ma 3lich", text2: "It's okay / Never mind" },
    { text: "Mya", text2: "100" },
    { text: "Khamsa w 3echrin derhem", text2: "25 dirhams" },
    { text: "L3a2ila", text2: "Family" },
    { text: "9hwa", text2: "Coffee" },
    { text: "Kidayr labas?", text2: "How are you?" },
    { text: "3afak", text2: "Please" },
    { text: "Wach b3id?", text2: "Is it far?" },
    { text: "W9ef hna 3afak", text2: "Stop here, please" },
    { text: "Bnin bzzaf", text2: "It was delicious" },
    { text: "L7ssab 3afak", text2: "The bill, please" },
    { text: "3ndi réservation", text2: "I have a reservation" },
    { text: "Wach kayn l wifi?", text2: "Is there Wi-Fi?" },
    { text: "Bch7al hadchi?", text2: "How much is this?" },
    { text: "Ghali bzzaf!", text2: "It's too expensive!" },
    { text: "Khassni lm3awna", text2: "I need help" },
    { text: "Fin kayn sbitar?", text2: "Where is the hospital?" },
    { text: "Fin kayna toilette?", text2: "Where is the toilet?" },
    { text: "Fin kayn l7ammam?", text2: "Where is the hammam?" },
    { text: "Wach n9der nsewwer?", text2: "Can I take a photo?" },
    { text: "3jbatni t9aftkom", text2: "I love your culture" },
    { text: "Safi", text2: "Okay / Done / Enough" },
    { text: "Ma 3lich", text2: "It's okay / Never mind" },
    { text: "Mya", text2: "100" },
    { text: "Khamsa w 3echrin derhem", text2: "25 dirhams" },
    { text: "L3a2ila", text2: "Family" },
    { text: "9hwa", text2: "Coffee" }
];
/** Kidayr Labas How section. */
export default function KidayrLabasHowSection({ tileData = Tile_data } = {}) {
  return (
    <div className="border-t border-solid border-t-primary border-b border-b-primary block relative py-5.5 overflow-hidden" data-ditto-id="style-div">
      <div className="w-[911.925rem] h-[42.9px] flex pl-14 gap-14 whitespace-nowrap text-nowrap [animation-name:hm-marquee] [animation-duration:45s] [animation-timing-function:linear] [animation-iteration-count:infinite]" aria-hidden="true">
        {tileData.map((d, i) => <Tile key={i} d={d} styles={Tile_styles[i]} />)}
      </div>
      <p className="w-px h-px block absolute top-[64.9px] left-0 -m-px overflow-hidden whitespace-nowrap text-nowrap [clip-path:inset(50%)]">
        Darija phrases: Kidayr labas? (How are you?), 3afak (Please), Wach b3id? (Is it far?), W9ef hna 3afak (Stop here, please), Bnin bzzaf (It was delicious), L7ssab 3afak (The bill, please), 3ndi réservation (I have a reservation), Wach kayn l wifi? (Is there Wi-Fi?), Bch7al hadchi? (How much is this?), Ghali bzzaf! (It's too expensive!), Khassni lm3awna (I need help), Fin kayn sbitar? (Where is the hospital?), Fin kayna toilette? (Where is the toilet?), Fin kayn l7ammam? (Where is the hammam?), Wach n9der nsewwer? (Can I take a photo?), 3jbatni t9aftkom (I love your culture), Safi (Okay / Done / Enough), Ma 3lich (It's okay / Never mind), Mya (100), Khamsa w 3echrin derhem (25 dirhams), L3a2ila (Family), 9hwa (Coffee).
      </p>
      <button className="w-[7.225rem] h-7.5 block absolute top-[2.7125rem] left-3 z-2 py-[0.4375rem] px-3 rounded-[999px] text-xs font-bold leading-[0.9375rem] text-center [font-feature-settings:normal] bg-background shadow-[var(--primary)_0px_0px_0px_1px] transform-[matrix(1,0,0,1,0,-15)] cursor-pointer" data-component="button" aria-pressed="false" type="button">
        ❚❚ Pause motion
      </button>
    </div>
  );
}
