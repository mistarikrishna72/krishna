export const SITE = {
  whatsapp: "919427162414", // country code + number, no +
  instagram: "#",
};

export type Project = {
  name: string;
  text: string;
  type?: string;   // default: "Concept project"
  url?: string;    // live link; no button if empty
  image?: string;  // desktop screenshot in public/
  mobile?: string; // phone screenshot in public/
  color?: string;  // picked automatically if empty
};

// Add new projects at the end of this list
export const projects: Project[] = [
  {
    name: "Moonbean",
    text: "Café concept with a 3D coffee cup and scroll animations.",
    url: "https://moonbean-alpha.vercel.app/",
    image: "/moonbean.png",
    mobile: "/moonbean-mobile.png",
  },
  {
    name: "Maison Noor",
    text: "Salon concept where scrolling cuts the grand-opening ribbon.",
    url: "https://maisonnoor-pied.vercel.app/",
    image: "/noor.png",
    mobile: "/noor-mobile.png",
  },
    {
    name: "Ironhouse",
    text: "Gym concept where scrolling loads a 3D barbell.",
    url: "https://iron-house-gamma.vercel.app/",
    image: "/gym.png",
    mobile: "/gym-mobile.png",
  },
];