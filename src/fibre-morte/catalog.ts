export type View = {
  name: string;
  file: string;
  alt: string;
  scale?: number;
  pos?: string;
  illustration?: boolean;
};
export type Piece = {
  id: string;
  title: string;
  price: string;
  type: string;
  text: string;
  views: View[];
  chapter: "Collection 01" | "Sacrament 001" | "Sanctuary";
  cut?: "offset" | "relay";
  study?: string;
};
const front: View = {
  name: "Front",
  file: "offset-0.webp",
  alt: "Black zip hoodie with a diagonal metal zipper and high folded collar",
};
const back: View = {
  name: "Back",
  file: "offset-back.svg",
  alt: "A strip of black tape meets the silver Spine above the back hem",
};
const collar: View = {
  ...front,
  name: "Collar",
  scale: 1.78,
  pos: "49% 32%",
  alt: "The diagonal collar and off-centre zipper",
};
const shell: View = {
  name: "Shell",
  file: "shell.webp",
  alt: "The shared black OFFSET silhouette laid flat",
};
const silver: View = {
  name: "Hardware",
  file: "silver.webp",
  alt: "A faceted cross pull on a black zip, finish study",
};
const key: View = {
  name: "The Key",
  file: "key.webp",
  alt: "A sculpted Gothic cross with openwork detail, proposed sterling finish",
};
const opening = "Collection 01",
  archive = "Sanctuary";
export const pieces: Piece[] = [
  {
    id: "offset",
    title: "OFFSET",
    price: "$425",
    chapter: opening,
    cut: "offset",
    type: "Asymmetric zip-up",
    text: "The collar folds across the throat. On the back, a strip of black tape stops just above the hem. The silver Spine picks up the line.",
    views: [
      collar,
      front,
      back,
      {
        name: "Open",
        file: "offset-open.webp",
        alt: "Study of the raised collar, partly unzipped over a black tee",
      },
    ],
  },
  {
    id: "relay",
    title: "RELAY Carbon",
    price: "$395",
    chapter: opening,
    cut: "relay",
    type: "Raw-edge pullover",
    text: "A fine raw edge follows the shoulders and the pocket openings. Two orange stitches mark the pocket. A small cross hangs from the sleeve zip.",
    views: [
      {
        name: "Sleeve",
        file: "relay-study-1.webp",
        alt: "An aged silver cross on the charcoal sleeve zip",
      },
      {
        name: "Front",
        file: "relay-0.webp",
        alt: "Charcoal pullover with a shallow V seam and a kangaroo pocket",
      },
      {
        name: "Back",
        file: "relay-1.webp",
        alt: "The copper Spine below the raw shoulder seam",
      },
      {
        name: "Seam",
        file: "relay-study-0.webp",
        alt: "Close study of the raw pocket seam in the lighter sample wash",
      },
    ],
  },
  {
    id: "map",
    title: "The Way Back",
    price: "$145",
    chapter: opening,
    type: "RELAY map T-shirt",
    text: "A single orange thread runs from the shoulder blades through the street grid. It turns at the left hip and comes into view just above the front hem.",
    views: [
      {
        name: "Back",
        file: "map-1.webp",
        alt: "A street map with a fine orange route on the back of a black tee",
      },
      {
        name: "Front",
        file: "map-0.webp",
        alt: "The route reappears around the left hip below the small copper Spine",
      },
      {
        name: "Route",
        file: "map-1.webp",
        alt: "Street grid and orange route near the hip",
        scale: 2.1,
        pos: "37% 62%",
      },
    ],
  },
  {
    id: "smoke",
    title: "Dead Reckoning",
    price: "$295",
    chapter: "Sacrament 001",
    type: "Smoke crystal tee",
    text: "From a distance, a skull. Up close, streets traced in smoke and a river edged in light. The last route out burns amber. Planned as 50 numbered pieces, each with a matching archive card.",
    views: [
      {
        name: "Front",
        file: "smoke.webp",
        alt: "Sparse smoke and amber crystal lines trace a skull in profile on black cotton",
      },
      {
        name: "Crystals",
        file: "smoke.webp",
        alt: "Smoke, clear and amber stones in the planned artwork",
        scale: 1.98,
        pos: "51% 42%",
      },
    ],
  },
  {
    id: "tonal",
    title: "Tonal T-shirt",
    price: "$295",
    type: "Tonal tee",
    chapter: archive,
    study: "Point puncture study",
    text: "A tonal line runs from the collar to the hem. This early concept explores how a second layer might change the fall of the cotton.",
    views: [
      {
        name: "Silhouette",
        file: "tonal.webp",
        alt: "A flat study of the tonal black T-shirt with a diagonal seam",
      },
      {
        name: "Detail",
        file: "tonal.webp",
        alt: "A black-on-black line across the chest",
        scale: 1.6,
        pos: "56% 35%",
      },
    ],
  },
  {
    id: "point",
    title: "OFFSET / Point",
    price: "$695",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Point puncture study",
    text: "The first jacket study takes the diagonal collar and uninterrupted back line from OFFSET. It asks how much structure the interior can carry while keeping the shape.",
    views: [shell, front, back],
  },
  {
    id: "edge",
    title: "OFFSET / Edge",
    price: "$995",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Stab resistance study",
    text: "The collar opens on the diagonal. This separate study considers how a proposed inner layer moves when the wearer reaches forward or sits.",
    views: [collar, shell, back],
  },
  {
    id: "core",
    title: "OFFSET / Core",
    price: "$1,495",
    type: "OFFSET zip-up",
    chapter: archive,
    study: "Ballistic study",
    text: "The central question is proportion. Could the same black outer silhouette accommodate a different interior and retain the drape of the original?",
    views: [back, front, shell],
  },
  {
    id: "custom",
    title: "OFFSET / Atelier",
    price: "$2,495",
    type: "Extra-premium zip-up",
    chapter: archive,
    study: "Ballistic study · Custom finish",
    text: "A proposal for individually finished hardware on the OFFSET silhouette. A faceted cross catches light against the matte black zip.",
    views: [silver, front, back],
  },
  {
    id: "founder",
    title: "Founder’s Edition",
    price: "$5,000",
    type: "Private commission",
    chapter: archive,
    study: "Ballistic study · Private commission",
    text: "The first two would belong to the founders. A Gothic cross in .925 sterling silver would carry a serial number on its reverse. Each hand-finished piece would be fitted to its wearer and paired with a signed archive card.",
    views: [key, front, back],
  },
];
export const warning =
  "Untested concept. No protective rating. Do not rely on this design for protection.";
export const imagePath = (v: View) => "images/" + v.file;
export function media(p: Piece): View[] {
  if (p.chapter !== opening) return p.views;
  return [
    ...p.views,
    ...["S", "L", "3XL", "5XL"].flatMap((size, i) =>
      ["Standing", "Seated"].map((pose, j) => ({
        name: size + " · " + pose,
        alt: `${p.title} on a ${pose.toLowerCase()} model, ${size} styling concept`,
        file: `${p.id}-study-fit-${(2 * i + j + 4) % 8}.webp`,
        illustration: true,
      })),
    ),
  ];
}
