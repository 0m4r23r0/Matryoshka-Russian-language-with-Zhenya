import "./globals.css";
import "./ditto.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Free Darija audio pack: 22 phrases in Salma's voice · darijaguide.",
  "description": "22 everyday Moroccan Darija phrases, two from every section of the darijaguide app, recorded by Salma. Normal and slow speed. Free.",
  "alternates": {
    "canonical": "https://darijaguide.com/free-audio"
  },
  "openGraph": {
    "title": "darijaguide. Speak Darija like you actually live here.",
    "description": "1:1 Darija lessons with a native speaker, plus the darijaguide app for travellers.",
    "type": "website",
    "siteName": "darijaguide",
    "url": "https://darijaguide.com",
    "images": [
      "https://darijaguide.com/opengraph-image.png?opengraph-image.0y8qeks.7j.3z.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "darijaguide. Speak Darija like you actually live here.",
    "description": "1:1 Darija lessons with a native speaker, plus the darijaguide app for travellers.",
    "images": [
      "https://darijaguide.com/twitter-image.png?twitter-image.0y8qeks.7j.3z.png"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/images/a06255e4a5d3.png",
        "type": "image/png",
        "sizes": "1024x1024"
      }
    ],
    "apple": [
      {
        "url": "/assets/cloned/images/47af1147c106.png",
        "type": "image/png",
        "sizes": "1024x1024"
      }
    ]
  }
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <body className="block text-foreground [font-family:jakarta,_'jakarta_Fallback',_system-ui,_sans-serif,_system-ui,_sans-serif] text-base font-normal not-italic leading-[1.625rem] tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:'kern',_'ss01'] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background">
        {children}
      </body>
    </html>
  );
}
