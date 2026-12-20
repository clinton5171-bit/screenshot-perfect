import closeup from "@/assets/poedagar-closeup.jpg.asset.json";
import boxDisplay from "@/assets/poedagar-box-display.jpg.asset.json";
import stand from "@/assets/poedagar-stand.jpg.asset.json";
import giftBox from "@/assets/poedagar-gift-box.jpg.asset.json";
import lume from "@/assets/poedagar-lume.jpg.asset.json";
import perfumePackage from "@/assets/poedagar-perfume-package.jpg.asset.json";
import heroWide from "@/assets/hero-wide.jpg.asset.json";
import heroTall from "@/assets/hero-tall.jpg.asset.json";
import business from "@/assets/occasion-business.jpg.asset.json";
import everyday from "@/assets/occasion-everyday.jpg.asset.json";
import special from "@/assets/occasion-special.jpg.asset.json";
import gifting from "@/assets/occasion-gifting.jpg.asset.json";
import detailSteel from "@/assets/detail-steel.jpg.asset.json";

export type SiteImage = { src: string; alt: string; width: number; height: number };

/** Real product photographs supplied by Reylics. */
export const productPhotos = {
  closeup: {
    src: closeup.url,
    alt: "Reylics Poedagar watch with green sunburst dial and steel bracelet on a white cushion",
    width: 1024,
    height: 1024,
  },
  boxDisplay: {
    src: boxDisplay.url,
    alt: "Reylics Poedagar watch displayed in its white presentation box",
    width: 1000,
    height: 1000,
  },
  stand: {
    src: stand.url,
    alt: "Reylics Poedagar watch with green dial shown from the front on a display stand",
    width: 720,
    height: 720,
  },
  giftBox: {
    src: giftBox.url,
    alt: "Reylics Poedagar watch beside its Poedagar gift box and guarantee card",
    width: 1000,
    height: 1000,
  },
  lume: {
    src: lume.url,
    alt: "Reylics Poedagar watch hands glowing in low light",
    width: 960,
    height: 960,
  },
  perfumePackage: {
    src: perfumePackage.url,
    alt: "Reylics Poedagar watch with its gift bag, box and complimentary perfume",
    width: 682,
    height: 1024,
  },
} satisfies Record<string, SiteImage>;

/** Campaign and lifestyle photography. */
export const campaignPhotos = {
  heroWide: {
    src: heroWide.url,
    alt: "Green-dial steel watch worn with a black suit and white cuff",
    width: 1536,
    height: 1024,
  },
  heroTall: {
    src: heroTall.url,
    alt: "Green-dial steel watch on a wrist as a white shirt cuff is adjusted",
    width: 1152,
    height: 1440,
  },
  business: {
    src: business.url,
    alt: "Man in a charcoal suit signing a document while wearing a green-dial steel watch",
    width: 1152,
    height: 1440,
  },
  everyday: {
    src: everyday.url,
    alt: "Man in a cream knit polo holding a coffee cup and wearing a green-dial steel watch",
    width: 1152,
    height: 1440,
  },
  special: {
    src: special.url,
    alt: "Man in a black tuxedo fastening a cufflink while wearing a green-dial steel watch",
    width: 1152,
    height: 1440,
  },
  gifting: {
    src: gifting.url,
    alt: "Green-dial steel watch in an ivory gift box beside a perfume bottle and satin ribbon",
    width: 1152,
    height: 1440,
  },
  detailSteel: {
    src: detailSteel.url,
    alt: "Close-up of a brushed steel watch bracelet and green dial with water droplets",
    width: 1536,
    height: 1024,
  },
} satisfies Record<string, SiteImage>;
