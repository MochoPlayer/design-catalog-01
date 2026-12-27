import { DesignView } from "./DesignView";
import { CartPick, CartProvider, DesignCart } from "./Cart";
import { ColorStudy } from "./ColorStudy";
import { colorGuide } from "./colorGuide";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { toggleCatalogTheme, useCatalogTheme } from "./theme";

type Section = "Styles" | "Specifics" | "Motion & Timing";

type StyleTag = "Motion & Timing" | "Custom";

type Medium = "Web" | "Video" | "UX";
type Usage = "Used" | "Explored" | "Not Yet Used";

type Slice = { src: string; y: number; h: number; alt: string };
type Project = { slice: Slice; title: string; date: string };

type Card = {
  id: string;
  name: string;
  section: Section;
  tags?: StyleTag[];
  color: string;
  typography: string;
  texture: string;
  layout: string;
  specifics: { color: string; typography: string; texture: string; layout: string };
  media: Medium[];
  status: Usage;
  custom?: boolean;
  ref: Slice;
  description: string;
  ask: string;
  amplifies?: string;
  source?: string;
  sourceLabel?: string;
  project?: Project;
};

const SECTIONS: Section[] = ["Styles", "Specifics", "Motion & Timing"];

const W = 1200;

const ASSET_FILES = [
  "cardboard.jpg",
  "ref-3b1b-motion.jpg",
  "ref-cardboard.jpg",
  "ref-claymation.jpg",
  "ref-felt.jpg",
  "ref-flat-vector.jpg",
  "ref-matte-clay.jpg",
  "ref-paper-cut.jpg",
  "tex-sprite-a.jpg",
  "tex-sprite-b.jpg",
  "type-refs.jpg",
  "vid-a.jpg",
  "vid-b.jpg",
  "control-overview.png",
  "reynolds-voice.png",
  "day-runner.png",
  "sujin-gradient-surfaces.jpg",
] as const;

function assetUrl(src: string): string {
  if (src.startsWith("asset:")) return "./assets/" + src.slice("asset:".length);
  return src;
}

function CatalogImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      draggable={false}
      style={{ width: "100%", height: "auto", display: "block" }}
    />
  );
}


const cards: Card[] = [
  {
    id: "swiss",
    name: "Swiss International / Editorial Grid",
    section: "Styles",
    media: ["Web"],
    color: "Black, white, restrained",
    texture: "Flat printed poster",
    layout: "Asymmetric modular grid",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:monochrome", typography: "type:neo-grotesque-swiss-sans", texture: "texture:tactile-paper-print-grain", layout: "layout:modular-swiss-bento-grid" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-cardboard.jpg", y: 750, h: 1679, alt: "1958 Swiss concert poster for musica viva, with large black circles and a strict typographic grid." },
    description: "Asymmetric grid, large geometric forms, and small disciplined type with generous empty space.",
    ask: "Swiss grid typography, asymmetric modular layout, crisp 1px hairlines, huge typographic scale, generous whitespace",
  },
  {
    id: "bento",
    name: "Bento Grid Dashboard",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Soft varied tile colors",
    texture: "Rounded modular cards",
    layout: "Modular bento tiles",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:modular-swiss-bento-grid" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-cardboard.jpg", y: 3208, h: 750, alt: "Bento grid portfolio layout with modular rounded cards of different sizes and colors." },
    description: "Modular rounded tiles of different sizes, each holding one clear idea, with even gaps between them.",
    ask: "Apple-style bento grid, modular rounded cards, clear visual hierarchy per tile, balanced negative space",
  },
  {
    id: "neo",
    name: "Neo-Brutalism",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Saturated high-contrast blocks",
    texture: "Hard offset shadows",
    layout: "Thick-bordered blocks",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:complementary", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:modular-swiss-bento-grid" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-cardboard.jpg", y: 0, h: 750, alt: "Gumroad homepage with bold black type, thick outlines, hard-edged buttons, and bright pink accents." },
    description: "Thick black borders, hard offset shadows, saturated blocks, and bold grotesk type.",
    ask: "neo-brutalism UI, thick 2-3px black borders, hard offset drop shadows, high-contrast saturated blocks, bold grotesk type",
    source: "https://gumroad.com/",
    sourceLabel: "Gumroad",
  },
  {
    id: "bauhaus",
    name: "Bauhaus / Mid-Century Modern Graphic",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Bold orange field",
    texture: "Cut-paper geometric shapes",
    layout: "Bold geometric composition",
    typography: "Broadsheet / Condensed Display",
    specifics: { color: "color:vivid", typography: "type:broadsheet-condensed-display", texture: "texture:tactile-paper-print-grain", layout: "layout:editorial-magazine-asymmetric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-matte-clay.jpg", y: 900, h: 1841, alt: "Saul Bass poster for Anatomy of a Murder, a cut-paper figure broken into bold geometric shapes on orange." },
    description: "Bold geometric shapes and modernist composition, in the graphic language of Saul Bass and Charley Harper.",
    ask: "Bauhaus mid-century modern graphic, Saul Bass or Charley Harper, bold geometric shapes, modernist composition",
    source: "https://www.sfmoma.org/artwork/2000.514/",
    sourceLabel: "SFMOMA, Saul Bass",
  },
  {
    id: "cutaway",
    name: "Isometric Technical / Architectural Cutaway",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Clean flat color",
    texture: "Diagrammatic illustration",
    layout: "Axonometric cutaway view",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:high-key-daylight", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:spatial-diagram-isometric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-claymation.jpg", y: 3450, h: 849, alt: "Isometric architectural cutaway of houses and an apartment building, showing interiors floor by floor." },
    description: "Clean axonometric cutaways and exploded views, with the diagrammatic clarity of Monument Valley.",
    ask: "isometric technical architectural cutaway, axonometric exploded view, clean diagram clarity, Monument Valley",
    source: "https://www.behance.net/gallery/194164643/Isometric-cutaways",
    sourceLabel: "Behance, isometric cutaways",
  },
  {
    id: "v-cutaway",
    name: "Isometric & Cutaway 3D Engineering",
    section: "Styles",
    tags: ["Motion & Timing"],
    media: ["Video"],
    color: "Studio blue backdrop",
    texture: "Machined metal surfaces",
    layout: "Cutaway reveals internals",
    typography: "Technical Monospace",
    specifics: { color: "color:monochrome", typography: "type:technical-monospace", texture: "texture:brushed-metal-hardware", layout: "layout:spatial-diagram-isometric" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 6975, h: 675, alt: "A jet engine cut open on a blue stand, showing the fan, compressor stages, and turbine inside the casing." },
    description: "A machine is sliced open and turned so internal parts, flow, and structure can be read. Best for engineering explainers of how a mechanism works inside.",
    ask: "Use the Isometric & Cutaway 3D Engineering style",
    source: "https://www.youtube.com/watch?v=Q3OiVuAKN9w",
    sourceLabel: "YouTube · TheInfinityGraphics",
  },
  {
    id: "luxury",
    name: "Luxury Minimal / High-Fashion Editorial",
    section: "Styles",
    media: ["Web"],
    color: "Monochrome restraint",
    texture: "Full-bleed photography",
    layout: "Sparse editorial layout",
    typography: "High-Contrast Modern Serif",
    specifics: { color: "color:monochrome", typography: "type:high-contrast-modern-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:editorial-magazine-asymmetric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-felt.jpg", y: 1580, h: 750, alt: "Toteme fashion homepage with a quiet serif wordmark, sparse navigation, and full-bleed product photography." },
    description: "Monochrome serif, full-bleed photography, and the restrained editorial calm of a luxury fashion house.",
    ask: "luxury minimal high-fashion editorial, monochrome serif, full-bleed photography, Awwwards luxury house restraint",
    source: "https://moodie.dev/blog/quiet-luxury-web-design/",
    sourceLabel: "Moodie, Toteme",
  },

  {
    id: "cinematic",
    name: "Cinematic Translucent 3D (Pixar / Nature Doc)",
    section: "Styles",
    tags: ["Motion & Timing"],
    media: ["Video"],
    color: "Subsurface & volumetric sunbeams",
    texture: "Translucent 3D",
    layout: "Cinematic depth",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:gradient", typography: "type:neo-grotesque-swiss-sans", texture: "texture:translucent-glass-refraction", layout: "layout:single-subject-hero-gallery" },
    status: "Explored",
    ref: { src: "asset:ref-paper-cut.jpg", y: 1203, h: 675, alt: "Pixar Luca still of two sea-monster characters swimming underwater in cinematic blue light." },
    description: "Cinematic 3D characters in lit water, with soft volume, rich color, and film-like depth.",
    ask: "cinematic 3D studio render, translucent subsurface scattering, volumetric sunbeams, Pixar lighting",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 2025, h: 675, alt: "Mario's sunlit sea Ctenophora prototype, from The Evolution of a Living OS." },
      title: "The Evolution of a Living OS — v5 Sunlit Sea Prototype",
      date: "Dec 2026",
    },
  },
  {
    id: "dark",
    name: "Dark Technical / Engineered Minimal (Ethiack-Inspired)",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Near-black, one green accent",
    texture: "Hairline grids, no glow",
    layout: "Precise engineered grid",
    typography: "Technical Monospace",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:technical-monospace", texture: "texture:flat-crisp-vector", layout: "layout:dense-technical-dashboard" },
    status: "Used",
    ref: { src: "asset:ref-cardboard.jpg", y: 3958, h: 750, alt: "Linear homepage on a near-black canvas, with large white type and a dark product interface below." },
    description: "Near-black canvas, precise hairlines, restrained type, and one quiet accent instead of glow.",
    ask: "deep #061217 dark canvas, surgical #5EFF88 accent, 1px hairline grids, Geist + Geist Mono, zero AI glow slop",
    source: "https://linear.app/",
    sourceLabel: "Linear",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 675, h: 675, alt: "Mario's v3 dark technical frame with a rising spine, from the Drive OS evolution." },
      title: "Drive OS Evolution — v3 Dark Technical Frame",
      date: "Dec 2026",
    },
  },
  {
    id: "v-ethiack",
    name: "Ethiack Dark-Mode Technical Motion",
    section: "Motion & Timing",
    amplifies: "Dark technical design language",
    media: ["Video"],
    color: "Deep green-black restraint",
    texture: "Mono labels, hairlines",
    layout: "Briefing-like frame structure",
    typography: "Technical Monospace",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:technical-monospace", texture: "texture:flat-crisp-vector", layout: "layout:dense-technical-dashboard" },
    status: "Used",
    ref: { src: "asset:vid-b.jpg", y: 2700, h: 675, alt: "Ethiack presentation title card with the words ethiack.com in white on a deep green field." },
    description: "Restrained dark green-black frames, mono labels, and hairline structure, paced like an engineered briefing. Best for technical architecture and operating-system explainers that should feel precise, not glossy.",
    ask: "Use the Ethiack Dark-Mode Technical Motion style",
    source: "https://www.youtube.com/watch?v=LAV53tSOxXw",
    sourceLabel: "YouTube · Ethiack",
  },
  {
    id: "warm",
    name: "Warm Daylight Editorial / Paper Web",
    section: "Styles",
    media: ["Web"],
    color: "Warm ivory daylight",
    texture: "Paper-like page",
    layout: "Open editorial space",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:high-key-daylight", typography: "type:humanist-renaissance-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:editorial-magazine-asymmetric" },
    status: "Explored",
    ref: { src: "asset:ref-cardboard.jpg", y: 4708, h: 853, alt: "Kinfolk website for Issue 52, with a quiet serif masthead, generous white space, and a centered magazine cover." },
    description: "Quiet editorial serif, lots of open space, and a calm paper-like page built around one image.",
    ask: "warm ivory cream canvas, expressive serif display + humanist sans, organic accent palette, sunlit editorial warmth",
    source: "https://www.kinfolk.com/",
    sourceLabel: "Kinfolk",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 3375, h: 675, alt: "Mario's v4 warm daylight field guide frame, from The Evolution of a Living OS." },
      title: "The Evolution of a Living OS — v4 Warm Daylight Field Guide",
      date: "Dec 2026",
    },
  },

  {
    id: "manim",
    name: "3Blue1Brown / Manim Mathematical Design System",
    section: "Styles",
    tags: ["Motion & Timing"],
    media: ["Video", "Web"],
    color: "Luminous blue, gold, teal on dark slate",
    texture: "Crisp vector geometry & hairline grids",
    layout: "Uncluttered spatial math diagram",
    typography: "Technical Monospace",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:technical-monospace", texture: "texture:flat-crisp-vector", layout: "layout:spatial-diagram-isometric" },
    status: "Used",
    ref: { src: "asset:ref-paper-cut.jpg", y: 3453, h: 675, alt: "Official 3Blue1Brown still from Vectors, Essence of Linear Algebra: a yellow vector on a dark grid, a teal column matrix, and cyan vector notation." },
    description: "A visual design language for technical intuition: deep dark slate canvas, high-contrast color-coded vectors and matrices, crisp LaTeX notation typography, and generous spatial breathing room.",
    ask: "3Blue1Brown / Manim visual design system, deep dark slate canvas, luminous blue/gold/teal color coding, crisp LaTeX notation typography, clean diagram layout",
    source: "https://www.youtube.com/watch?v=fNk_zzaMoSs",
    sourceLabel: "3Blue1Brown, Vectors",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 4050, h: 675, alt: "Mario's Estructuras Manim frame showing a portal frame and a stiffness-matrix assembly diagram." },
      title: "Cálculo y Diseño de Estructuras — Tema 5 Manim videos, UPM ETSII",
      date: "Dec 2026",
    },
  },
  {
    id: "v-manim",
    name: "Manim / 3Blue1Brown — Parametric Motion & Morphing",
    section: "Motion & Timing",
    amplifies: "3Blue1Brown mathematical design system",
    media: ["Video"],
    color: "Sheared teal grid, green & coral basis vectors",
    texture: "Continuous animated vector paths",
    layout: "Guided step-by-step spatial morph",
    typography: "Technical Monospace",
    specifics: { color: "color:complementary", typography: "type:technical-monospace", texture: "texture:flat-crisp-vector", layout: "layout:spatial-diagram-isometric" },
    status: "Used",
    ref: { src: "asset:ref-3b1b-motion.jpg", y: 0, h: 675, alt: "Official 3Blue1Brown still from Linear transformations and matrices showing a sheared teal coordinate grid with green and coral basis vectors." },
    description: "Video amplification of the 3Blue1Brown design language: continuous parametric grid warps, smooth equation-to-geometry morphs, and deliberate narration-synced pauses so each mathematical step clicks visually.",
    ask: "Manim / 3Blue1Brown parametric motion, continuous grid transformations, smooth LaTeX-to-geometry morphs, narration-synced timing and pauses",
    source: "https://www.youtube.com/watch?v=kYB8IZa5AuE",
    sourceLabel: "3Blue1Brown, Linear transformations",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 4050, h: 675, alt: "Mario's Estructuras Manim frame showing a portal frame and a stiffness-matrix assembly diagram." },
      title: "Cálculo y Diseño de Estructuras — Tema 5 Manim videos, UPM ETSII",
      date: "Dec 2026",
    },
  },
  {
    id: "v-notion",
    name: "Notion — Calm Choreographed Walkthrough",
    section: "Motion & Timing",
    amplifies: "Calm product UI design",
    media: ["Video", "UX"],
    color: "Soft neutral palette",
    texture: "Line-drawn illustration",
    layout: "Calm paced walkthrough",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 0, h: 675, alt: "Notion title card for What is Notion, with a line drawing of a person at a laptop surrounded by pages." },
    description: "A calm, deliberate tour that opens on a feeling, then lets each choreographed interface action breathe. Best for product films that should feel quiet, clear, and considered.",
    ask: "Use the Notion Calm Choreographed Walkthrough style",
    source: "https://www.youtube.com/watch?v=oTahLEX3NXo",
    sourceLabel: "YouTube · Notion",
  },
  {
    id: "v-canva",
    name: "Canva — Instructional UI Walkthrough",
    section: "Motion & Timing",
    amplifies: "Visual editor UI design",
    media: ["Video", "UX"],
    color: "Bright interface colors",
    texture: "Clean product UI",
    layout: "Zooms follow narration",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:high-key-daylight", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:dense-technical-dashboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 675, h: 675, alt: "Canva editor with the Elements panel open beside a purple travel poster on the canvas." },
    description: "A sub-minute show-and-tell that zooms and highlights the interface exactly as the narrator gives the next instruction. Best for visual tools where the interface itself is the explanation.",
    ask: "Use the Canva Instructional UI Walkthrough style",
    source: "https://www.youtube.com/watch?v=SGmmiq70uk4",
    sourceLabel: "YouTube · Canva",
  },
  {
    id: "v-superhuman",
    name: "Superhuman — Silent UI Demo",
    section: "Motion & Timing",
    amplifies: "Minimal product UI design",
    media: ["Video", "UX"],
    color: "Soft pastel gradient",
    texture: "Minimal title card",
    layout: "Instant before-and-after",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:gradient", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 4275, h: 675, alt: "Superhuman AI title card in white type on a soft pastel gradient." },
    description: "No voiceover: the interface proves its speed through a selection, a click, and an instant before-and-after. Best for short demos where the on-screen result is the proof.",
    ask: "Use the Superhuman Silent UI Demo style",
    source: "https://www.youtube.com/watch?v=DjR8G1bE5ss",
    sourceLabel: "YouTube · Superhuman",
  },
  {
    id: "v-figma",
    name: "Figma — Brand Animation Onboarding",
    section: "Motion & Timing",
    amplifies: "Geometric brand design",
    media: ["Video"],
    color: "Colorful brand shapes",
    texture: "Flat geometric forms",
    layout: "Centered brand composition",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:block", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 0, h: 675, alt: "Figma wordmark centered among colorful geometric brand shapes on a white field." },
    description: "Pure brand animation, with no product interface, that argues design is a team sport. Best for onboarding films that should sell the why before the how.",
    ask: "Use the Figma Brand Animation Onboarding style",
    source: "https://www.youtube.com/watch?v=Cx2dkpBxst8",
    sourceLabel: "YouTube · Figma",
  },

  {
    id: "flat",
    name: "Flat Geometric Vector (Kurzgesagt-Style)",
    section: "Styles",
    media: ["Video"],
    color: "Bold color blocking",
    texture: "Flat geometric vector",
    layout: "Icon-filled poster layout",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:block", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-flat-vector.jpg", y: 0, h: 1600, alt: "Kurzgesagt poster of flat geometric icons arranged around a small Earth on a deep blue field." },
    description: "Bold flat shapes, clean color blocking, and friendly geometric characters with no realistic shading.",
    ask: "flat geometric vector, Kurzgesagt-inspired science art, bold color blocking, clean 2D motion graphics",
  },
  {
    id: "v-kurzgesagt",
    name: "Kurzgesagt Flat Vector",
    section: "Styles",
    media: ["Video"],
    color: "Bold saturated color",
    texture: "Flat vector scenes",
    layout: "Friendly diagram scenes",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:vivid", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:spatial-diagram-isometric" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 3375, h: 675, alt: "Kurzgesagt title card for The Egg, with a glowing illustrated egg on a dark star field." },
    description: "Flat vector scenes, bold color, and steady narrative pacing that turns big ideas into friendly diagrams. Best for science and concept explainers for a general audience.",
    ask: "Use the Kurzgesagt Flat Vector style",
    source: "https://www.youtube.com/watch?v=h6fcK_fRYaI",
    sourceLabel: "YouTube · Kurzgesagt",
  },
  {
    id: "paper",
    name: "Layered Paper-Cut (Papercraft)",
    section: "Styles",
    media: ["Video"],
    color: "Green, teal, red paper",
    texture: "Layered cut paper",
    layout: "Shallow paper relief",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:block", typography: "type:humanist-renaissance-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:single-subject-hero-gallery" },
    status: "Explored",
    ref: { src: "asset:ref-flat-vector.jpg", y: 1600, h: 1200, alt: "Eiko Ojala layered paper-cut illustration of a figure built from green, teal, and red cut-paper shapes with soft cast shadows." },
    description: "Stacked cut-paper layers with soft shadows between them, so the picture reads as a shallow paper relief.",
    ask: "layered paper-cut art, papercraft diorama, cut-paper depth shadows, matte cardstock relief",
    source: "https://www.thisiscolossal.com/2016/05/editorial-illustrations-cut-paper-textures-and-shadows-eiko-ojala/",
    sourceLabel: "Colossal, Eiko Ojala",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 1350, h: 675, alt: "Mario's paper-cut sea prototype with a Ctenophora, from The Evolution of a Living OS." },
      title: "The Evolution of a Living OS — v5 Paper-Cut Sea Prototype",
      date: "Dec 2026",
    },
  },
  {
    id: "v-paper",
    name: "Stop-Motion & Papercraft Animation",
    section: "Motion & Timing",
    amplifies: "Handmade papercraft design",
    media: ["Video"],
    color: "Warm physical light",
    texture: "Handmade paper objects",
    layout: "Tabletop stop-motion set",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:high-key-daylight", typography: "type:humanist-renaissance-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 5400, h: 675, alt: "Title card for Page, a paper stop-motion short, with a small folded paper figure on a wooden floor beside a book." },
    description: "Handmade paper objects move frame by frame on a real tabletop, with visible craft and physical light. Best for tactile stories that should feel built by hand.",
    ask: "Use the Stop-Motion & Papercraft Animation style",
    source: "https://www.youtube.com/watch?v=u9JTXEBLpjo",
    sourceLabel: "YouTube · Calgary Public Library",
  },
  {
    id: "cardboard",
    name: "Corrugated Cardboard & Kraft Diorama",
    section: "Styles",
    media: ["Video"],
    color: "Warm kraft tones",
    texture: "Corrugated fluted board",
    layout: "Miniature terrain scene",
    typography: "Broadsheet / Condensed Display",
    specifics: { color: "color:analogous", typography: "type:broadsheet-condensed-display", texture: "texture:tactile-paper-print-grain", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-flat-vector.jpg", y: 2800, h: 1000, alt: "Layered corrugated cardboard miniature terrain with visible fluted edges and a small cardboard house." },
    description: "Hand-cut corrugated board, visible fluted edges, and warm kraft tones built into a miniature scene.",
    ask: "corrugated cardboard diorama, kraft paper miniature theater, hand-cut cutouts, warm tabletop shadows",
    source: "https://www.instructables.com/Layered-Cardboard-Gaming-Terrain/",
    sourceLabel: "Instructables",
  },
  {
    id: "claymation",
    name: "Stop-Motion Claymation (Matte Clay)",
    section: "Styles",
    tags: ["Motion & Timing"],
    media: ["Video"],
    color: "Soft matte color",
    texture: "Fingerprinted matte clay",
    layout: "Miniature studio set",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:sculptural-matte-clay-felt", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-flat-vector.jpg", y: 3800, h: 675, alt: "Wallace and Gromit, Aardman stop-motion clay characters, with Wallace holding a brass instrument." },
    description: "Handmade clay characters with fingerprints, soft matte surfaces, and a miniature studio set.",
    ask: "stop-motion claymation, matte polymer clay miniature, tactile plasticine, miniature studio bokeh",
  },
  {
    id: "matte",
    name: "Sculptural Matte-Clay Miniature Diorama",
    section: "Styles",
    media: ["Video"],
    color: "Soft studio daylight",
    texture: "Single matte clay",
    layout: "Quiet sculpted interior",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:high-key-daylight", typography: "type:neo-grotesque-swiss-sans", texture: "texture:sculptural-matte-clay-felt", layout: "layout:single-subject-hero-gallery" },
    status: "Used",
    ref: { src: "asset:ref-flat-vector.jpg", y: 4475, h: 896, alt: "Matte white clay render of a quiet interior, with soft daylight, arches, a sofa, and a small tree." },
    description: "A single matte clay material, soft studio light, and sculpted forms that read as a quiet model.",
    ask: "sculptural matte-clay miniature diorama, museum tabletop model, soft studio global illumination, editorial UI overlay",
    source: "https://www.archivinci.com/blogs/what-is-clay-rendering",
    sourceLabel: "ArchiVinci clay render",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 0, h: 675, alt: "Mario's v5 cover diorama for The Evolution of a Living OS, a sculptural matte-clay miniature landscape." },
      title: "The Evolution of a Living OS — v5 Cover Diorama",
      date: "Dec 2026",
    },
  },
  {
    id: "felt",
    name: "Needle-Felted Wool & Textile",
    section: "Styles",
    media: ["Video"],
    color: "Warm wool tones",
    texture: "Needle-felted wool fiber",
    layout: "Hand-built miniature kitchen",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:analogous", typography: "type:humanist-renaissance-serif", texture: "texture:sculptural-matte-clay-felt", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-paper-cut.jpg", y: 0, h: 1203, alt: "Needle-felted wool miniature kitchen by Andrea Love, with a felt kettle, cups, and food on a small stove." },
    description: "Fuzzy needle-felted wool, visible fiber texture, and hand-built miniature objects.",
    ask: "needle-felted wool, stitched textile diorama, hand-sewn felt miniature, cozy tactile craft",
    source: "https://bust.com/andrea-love-felting-fiber-artist-cooking-with-wool/",
    sourceLabel: "BUST, Andrea Love",
  },
  {
    id: "glass",
    name: "Blown-Glass / Sculptural 3D (Apple & Awwwards)",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Translucent refracted color",
    texture: "Blown glass",
    layout: "Sculptural hanging forms",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:gradient", typography: "type:neo-grotesque-swiss-sans", texture: "texture:translucent-glass-refraction", layout: "layout:single-subject-hero-gallery" },
    status: "Explored",
    ref: { src: "asset:ref-paper-cut.jpg", y: 1878, h: 900, alt: "Dale Chihuly blown-glass chandelier of red, orange, and yellow glass forms hanging in a glass conservatory." },
    description: "Sculptural blown glass, translucent color, and light passing through curved, glossy forms.",
    ask: "blown-glass 3D sculpture, refracted caustics on warm ivory, Apple keynote 3D, Awwwards gallery lighting",
    project: {
      slice: { src: "asset:cardboard.jpg", y: 2700, h: 675, alt: "Mario's glass gallery Ctenophora prototype, from The Evolution of a Living OS." },
      title: "The Evolution of a Living OS — v5 Glass Gallery Prototype",
      date: "Dec 2026",
    },
  },
  {
    id: "riso",
    name: "Risograph / Editorial Print",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Limited soy-ink spot colors",
    texture: "Halftone grain, cream paper",
    layout: "Editorial zine spread",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:duotone", typography: "type:humanist-renaissance-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:editorial-magazine-asymmetric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-paper-cut.jpg", y: 2778, h: 675, alt: "Open risograph zine with blue and pink soy-ink illustrations, halftone texture, and cream paper." },
    description: "Soy-ink overprint, visible halftone grain, and limited spot colors on textured cream paper.",
    ask: "risograph print, soy-ink halftone texture, textured cream paper, editorial science book illustration",
  },
  {
    id: "anime",
    name: "Anime / Cel-Shaded 2D",
    section: "Styles",
    media: ["Video"],
    color: "Painterly sunlit palette",
    texture: "Crisp cel shading",
    layout: "Layered painted backgrounds",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:high-key-daylight", typography: "type:humanist-renaissance-serif", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-claymation.jpg", y: 0, h: 675, alt: "Makoto Shinkai Your Name still of two students on a hillside above a sunlit city, with painterly anime backgrounds." },
    description: "Crisp cel shading, expressive characters, and painterly backgrounds in the hand-drawn anime tradition of Ghibli and Makoto Shinkai.",
    ask: "anime cel-shaded 2D, Ghibli or Makoto Shinkai hand-drawn animation, painterly backgrounds, crisp cel shadows",
    source: "https://comicbook.com/anime/news/10-years-later-makoto-shinkais-your-name-gets-an-official-new-release/",
    sourceLabel: "ComicBook, Your Name",
  },
  {
    id: "pixel",
    name: "Pixel Art / Retro 16-Bit",
    section: "Styles",
    tags: ["Motion & Timing"],
    media: ["Video", "Web"],
    color: "Limited retro palette",
    texture: "Crisp pixel grid",
    layout: "Isometric village view",
    typography: "Technical Monospace",
    specifics: { color: "color:duotone", typography: "type:technical-monospace", texture: "texture:raw-pixel-lo-fi-raster", layout: "layout:spatial-diagram-isometric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-claymation.jpg", y: 675, h: 952, alt: "Isometric pixel-art village with timber houses, a cart, and a limited retro palette." },
    description: "A crisp pixel grid, limited retro palettes, and isometric or side-scrolling worlds.",
    ask: "pixel art, retro 16-bit, crisp pixel grid, limited palette, isometric or side-scrolling world",
    source: "https://xilurus.itch.io/pixel-isometric-village",
    sourceLabel: "Xilurus, pixel isometric village",
  },
  {
    id: "water",
    name: "Watercolor & Ink Field Illustration",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Soft watercolor wash",
    texture: "Pen-and-ink linework",
    layout: "Scientific plate layout",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:gradient", typography: "type:humanist-renaissance-serif", texture: "texture:tactile-paper-print-grain", layout: "layout:editorial-magazine-asymmetric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-claymation.jpg", y: 1627, h: 1823, alt: "USDA pomological watercolor of a roselle stem with red calyces, fine ink outlines, and handwritten notes." },
    description: "Botanical and scientific naturalist plates, hand-painted watercolor wash with fine pen-and-ink drawing.",
    ask: "watercolor and ink field illustration, botanical scientific naturalist plate, hand-painted wash, fine pen ink",
    source: "https://commons.wikimedia.org/wiki/File:Pomological_Watercolor_POM00007235.jpg",
    sourceLabel: "Wikimedia Commons, USDA pomological watercolor",
  },
  {
    id: "lowpoly",
    name: "Low-Poly 3D / Faceted Geometric",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Stylized dramatic lighting",
    texture: "Flat-shaded polygons",
    layout: "Faceted geometric forms",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:gradient", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:spatial-diagram-isometric" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-matte-clay.jpg", y: 2741, h: 800, alt: "Low-poly faceted illustrations including a green Hulk, a yellow Pikachu, and geometric portraits." },
    description: "Crisp flat-shaded polygonal meshes and stylized dramatic lighting.",
    ask: "low-poly 3D, faceted geometric mesh, flat-shaded polygons, stylized dramatic lighting",
    source: "https://inspirationfeed.com/geometric-low-poly-art/",
    sourceLabel: "Inspirationfeed, low poly art",
  },
  {
    id: "spatial",
    name: "Apple Spatial / Frosted Glass UI",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Translucent frosted depth",
    texture: "Frosted glass surfaces",
    layout: "Floating spatial windows",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:gradient", typography: "type:neo-grotesque-swiss-sans", texture: "texture:translucent-glass-refraction", layout: "layout:modular-swiss-bento-grid" },
    status: "Explored",
    ref: { src: "asset:ref-cardboard.jpg", y: 2429, h: 779, alt: "Apple visionOS spatial windows floating in a room, with translucent browser chrome over the environment." },
    description: "Floating translucent windows, frosted glass surfaces, and soft depth over a real environment.",
    ask: "Apple HIG spatial glass, translucent frosted surfaces, subtle specular rim, soft elevation shadows, crisp humanist sans",
  },
  {
    id: "retro",
    name: "Retro / Y2K / Skeuomorphic OS",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Nostalgic desktop palette",
    texture: "Beveled window chrome",
    layout: "Overlapping OS windows",
    typography: "Technical Monospace",
    specifics: { color: "color:analogous", typography: "type:technical-monospace", texture: "texture:raw-pixel-lo-fi-raster", layout: "layout:modular-swiss-bento-grid" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-felt.jpg", y: 0, h: 780, alt: "Poolsuite FM desktop styled as a classic Mac, with overlapping windows, a CD, and a dock of nostalgic icons." },
    description: "Nostalgic window chrome, beveled buttons, and playful personality drawn from classic Mac, Windows 95, and Poolsuite.",
    ask: "retro Y2K skeuomorphic OS, classic Mac or Windows 95 window chrome, beveled buttons, Poolsuite personality",
    source: "https://boingboing.net/2021/10/28/poolsuite-conjures-the-perfect-1990s-desktop-environment.html",
    sourceLabel: "Boing Boing, Poolsuite",
  },
  {
    id: "clayui",
    name: "Claymorphism / Soft 3D UI",
    section: "Styles",
    media: ["Web", "UX"],
    color: "Soft pastel palette",
    texture: "Plump inflated surfaces",
    layout: "Rounded card layout",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:sculptural-matte-clay-felt", layout: "layout:modular-swiss-bento-grid" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-felt.jpg", y: 780, h: 800, alt: "Claymorphism UI kit with plump rounded purple cards, soft inflated buttons, and pastel icons." },
    description: "Plump rounded inflated cards, double inner and outer soft shadows, and friendly tactile surfaces.",
    ask: "claymorphism soft 3D UI, plump rounded inflated cards, double soft shadows, friendly tactile surfaces",
    source: "https://assetstore.unity.com/packages/2d/gui/claymorphism-ui-kit-for-unity-418644",
    sourceLabel: "Unity Asset Store, Claymorphism UI kit",
  },
  {
    id: "v-apple",
    name: "Tactile 3D Material & Hardware Motion",
    section: "Motion & Timing",
    amplifies: "Hardware material design",
    media: ["Video"],
    color: "Clean studio lighting",
    texture: "Thin metal and glass",
    layout: "Profile product stack",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:high-key-daylight", typography: "type:neo-grotesque-swiss-sans", texture: "texture:brushed-metal-hardware", layout: "layout:single-subject-hero-gallery" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 4725, h: 675, alt: "Apple iPhone Air product film showing four thin phones stacked in profile above the iPhone Air wordmark." },
    description: "Slow studio moves across real materials, edges, and finishes of a physical product. Best for hardware and material reveals.",
    ask: "Use the Tactile 3D Material & Hardware Motion style",
    source: "https://www.youtube.com/watch?v=sKJ0_NNcJzI",
    sourceLabel: "YouTube · Apple",
  },

  {
    id: "ligne",
    name: "Ligne Claire / Graphic Novel",
    section: "Styles",
    media: ["Video", "Web"],
    color: "Flat atmospheric color",
    texture: "Uniform ink linework",
    layout: "Comic mural composition",
    typography: "Humanist / Renaissance Serif",
    specifics: { color: "color:analogous", typography: "type:humanist-renaissance-serif", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:ref-matte-clay.jpg", y: 0, h: 900, alt: "Yves Chaland comic mural in Brussels, uniform ink linework, flat color, a yellow tram and street figures." },
    description: "Uniform crisp ink linework and flat atmospheric color fills, in the Tintin and Moebius ligne claire tradition.",
    ask: "ligne claire graphic novel, Tintin or Moebius uniform ink line, flat atmospheric color fills",
    source: "https://commons.wikimedia.org/wiki/File:Comic_mural_Le_jeune_Albert,_Yves_Chaland,_Bruxelles.jpg",
    sourceLabel: "Wikimedia Commons, Yves Chaland mural",
  },
  {
    id: "v-duolingo",
    name: "Duolingo — 30-Second Brand Demo",
    section: "Motion & Timing",
    amplifies: "Playful animated brand design",
    media: ["Video"],
    color: "Bright playful palette",
    texture: "Flat animated characters",
    layout: "Short brand story arc",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:vivid", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 1350, h: 900, alt: "Duolingo animation of a customer at a donut stall talking with the seller." },
    description: "A roughly 30-second animated brand story that sells free, fun, and effective without touring the app. Best for simple consumer products that need an emotional payoff fast.",
    ask: "Use the Duolingo 30-Second Brand Demo style",
    source: "https://www.youtube.com/watch?v=P3ZTxke4AOU",
    sourceLabel: "YouTube · Duolingo",
  },
  {
    id: "v-slack",
    name: "Slack — Problem-to-Platform Demo",
    section: "Motion & Timing",
    amplifies: "Product platform UI design",
    media: ["Video", "UX"],
    color: "Slack brand purples",
    texture: "Layered product panels",
    layout: "Problem-to-platform arc",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 2250, h: 675, alt: "Slack title card reading What is Slack? Your Work OS, beside layered product panels." },
    description: "Opens on a sharp problem statement, then mixes motion graphics with a few high-value interface moments. Best for broad platforms that should prove a handful of capabilities, not every feature.",
    ask: "Use the Slack Problem-to-Platform Demo style",
    source: "https://www.youtube.com/watch?v=EDATYbzYGiE",
    sourceLabel: "YouTube · Slack",
  },
  {
    id: "v-zapier",
    name: "Zapier — Concept-First Presenter Demo",
    section: "Motion & Timing",
    amplifies: "Simple icon-led concept design",
    media: ["Video"],
    color: "Dark purple field",
    texture: "Simple icon graphics",
    layout: "Concept before interface",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 2925, h: 675, alt: "Zapier graphic pairing an alarm-clock icon with the Slack logo on a dark purple field." },
    description: "A presenter and simple animated slides teach the trigger-and-action idea before any interface appears. Best for products whose core concept must land before the interface makes sense.",
    ask: "Use the Zapier Concept-First Presenter Demo style",
    source: "https://www.youtube.com/watch?v=wXc_lUEbUSA",
    sourceLabel: "YouTube · Zapier",
  },
  {
    id: "v-monday",
    name: "Monday.com — Multi-Persona Workflow Demo",
    section: "Motion & Timing",
    amplifies: "Workflow board UI design",
    media: ["Video", "UX"],
    color: "Bright board colors",
    texture: "Product board screens",
    layout: "Department-by-department flow",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:vivid", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 3600, h: 675, alt: "A laptop showing a monday.com project board, surrounded by teammate portraits and status chips." },
    description: "A longer use-case walkthrough that moves department by department through real boards and workflows. Best for multi-persona software where each viewer needs to see their own workflow.",
    ask: "Use the Monday.com Multi-Persona Workflow Demo style",
    source: "https://www.youtube.com/watch?v=T3qH-uY3t-Y",
    sourceLabel: "YouTube · monday.com",
  },
  {
    id: "v-loom",
    name: "Loom — Narrative Short-Film Demo",
    section: "Motion & Timing",
    amplifies: "Live-action brand film design",
    media: ["Video"],
    color: "Pink and orange backdrop",
    texture: "Live-action studio set",
    layout: "Before-and-after story",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 4950, h: 675, alt: "A presenter standing beside a laptop against a pink and orange studio backdrop in the Loom demo." },
    description: "A short comic film in which a character replaces another meeting with a recorded video message. Best for products whose value is easiest to feel as a before-and-after story.",
    ask: "Use the Loom Narrative Short-Film Demo style",
    source: "https://www.youtube.com/watch?v=bgOu-fN0QT4",
    sourceLabel: "YouTube · Loom",
  },
  {
    id: "v-hubspot",
    name: "HubSpot — Unified Platform Sales Demo",
    section: "Motion & Timing",
    amplifies: "Platform brand design",
    media: ["Video"],
    color: "Orange brand field",
    texture: "Presenter and animation",
    layout: "Platform-first narrative",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 5625, h: 675, alt: "HubSpot title card reading What is HubSpot, with a presenter holding a laptop against an orange field." },
    description: "Sells the connected platform first, using animation and interface proof, and ends on a low-pressure start. Best for multi-product suites that should be sold as one system.",
    ask: "Use the HubSpot Unified Platform Sales Demo style",
    source: "https://www.youtube.com/watch?v=GnIREMgz-SQ",
    sourceLabel: "YouTube · HubSpot",
  },
  {
    id: "v-salesforce",
    name: "Salesforce — Course-Structured Enterprise Demo",
    section: "Motion & Timing",
    amplifies: "Enterprise presenter design",
    media: ["Video"],
    color: "Blue brand field",
    texture: "Presenter-led frames",
    layout: "Course-like progression",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:monochrome", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-a.jpg", y: 6300, h: 675, alt: "Salesforce title card reading What is Salesforce? Salesforce Explained, with a presenter on a blue field." },
    description: "A conversational presenter builds a complex product like a course, returning to one anchor idea. Best for enterprise products that need layered explanation without losing the thread.",
    ask: "Use the Salesforce Course-Structured Enterprise Demo style",
    source: "https://www.youtube.com/watch?v=TUXh42V_ng4",
    sourceLabel: "YouTube · Salesforce",
  },
  {
    id: "v-asana",
    name: "Asana — Pain-Before-Product Demo",
    section: "Motion & Timing",
    amplifies: "Team portrait collage design",
    media: ["Video", "UX"],
    color: "Warm team palette",
    texture: "Portrait collage graphics",
    layout: "Pain before product",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:analogous", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 675, h: 675, alt: "Asana graphic with team portraits grouped under Operations, Design, Marketing, IT, and Sales." },
    description: "Shows a recognizable workplace struggle first, then the product across teams, and closes on social proof. Best for onboarding and awareness demos that start from a shared pain.",
    ask: "Use the Asana Pain-Before-Product Demo style",
    source: "https://www.youtube.com/watch?v=r5QdECL9e6c",
    sourceLabel: "YouTube · Asana",
  },
  {
    id: "v-intercom",
    name: "Intercom — End-to-End Workflow Demo",
    section: "Motion & Timing",
    amplifies: "Product screen UI design",
    media: ["Video", "UX"],
    color: "Dark navy field",
    texture: "Product screen panels",
    layout: "End-to-end workflow",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 1350, h: 675, alt: "Intercom product screens labeled AI Bot, AI Help Desk, and Proactive on a dark navy field." },
    description: "A UI-led walkthrough of the support workflow, from the AI bot to the help desk and back again. Best for product-led demos that must show how the pieces connect.",
    ask: "Use the Intercom End-to-End Workflow Demo style",
    source: "https://www.youtube.com/watch?v=6xQO5Rjz-v8",
    sourceLabel: "YouTube · Intercom",
  },
  {
    id: "v-vox",
    name: "Vox / Johnny Harris Editorial Explainer",
    section: "Motion & Timing",
    amplifies: "Editorial collage design",
    media: ["Video"],
    color: "Archival muted tones",
    texture: "Editorial collage, maps",
    layout: "Presenter-led argument",
    typography: "Broadsheet / Condensed Display",
    specifics: { color: "color:analogous", typography: "type:broadsheet-condensed-display", texture: "texture:tactile-paper-print-grain", layout: "layout:narrative-scroll-storyboard" },
    status: "Not Yet Used",
    ref: { src: "asset:vid-b.jpg", y: 4050, h: 675, alt: "Johnny Harris thumbnail for How the USA Colonized the USA, Mapped, a collage of historical portraits, soldiers, and flags." },
    description: "Editorial collage, maps, archival images, and a presenter-led argument with magazine pacing. Best for reported stories and historical or geographic explainers.",
    ask: "Use the Vox / Johnny Harris Editorial style",
    source: "https://www.youtube.com/watch?v=kTKogX9O7dY",
    sourceLabel: "YouTube · Johnny Harris",
  },
  {
    id: "custom-control-panel",
    name: "Control Panel",
    section: "Styles",
    tags: ["Custom"],
    custom: true,
    media: ["Web", "UX"],
    color: "Obsidian slate, ice blue, emerald",
    texture: "Matte polymer panels, hairline dividers",
    layout: "Left rail, usage gauges and status rows",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:neo-grotesque-swiss-sans", texture: "texture:matte-polymer-molded-plastic", layout: "layout:dense-technical-dashboard" },
    status: "Used",
    ref: { src: "asset:control-overview.png", y: 0, h: 800, alt: "Control Panel overview with usage gauges, agent status and program controls." },
    description: "A blue selection marks the active view. Paired gauges show usage at a glance, with agent and program controls below.",
    ask: "Use a slate dashboard with a blue navigation rail, paired radial gauges, compact agent rows and green status indicators.",
    project: {
      slice: { src: "asset:control-overview.png", y: 0, h: 800, alt: "Control Panel overview with usage gauges, agent status and program controls." },
      title: "Control Panel overview",
      date: "Nov 2026",
    },
  },
  {
    id: "custom-reynolds",
    name: "Reynolds",
    section: "Styles",
    tags: ["Custom"],
    custom: true,
    media: ["Web", "UX"],
    color: "Charcoal and electric blue",
    texture: "Luminous points on a matte surface",
    layout: "Voice indicator beside a conversation",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:low-key-chiaroscuro-dark", typography: "type:neo-grotesque-swiss-sans", texture: "texture:flat-crisp-vector", layout: "layout:single-subject-hero-gallery" },
    status: "Used",
    ref: { src: "asset:reynolds-voice.png", y: 0, h: 800, alt: "Reynolds speaking, with a luminous blue sailboat beside a conversation." },
    description: "A sailboat drawn in blue points of light responds to speech. The conversation and microphone controls sit alongside it.",
    ask: "Place a luminous blue point-cloud sailboat beside a charcoal chat panel. Use a soft blue glow, rounded messages and a circular voice control.",
    project: {
      slice: { src: "asset:reynolds-voice.png", y: 0, h: 800, alt: "Reynolds speaking, with a luminous blue sailboat beside a conversation." },
      title: "Reynolds voice interface",
      date: "Nov 2026",
    },
  },
  {
    id: "custom-day-runner",
    name: "Day Runner",
    section: "Styles",
    tags: ["Custom"],
    custom: true,
    media: ["Web", "UX"],
    color: "Cream, mustard and lavender",
    texture: "Graph paper and ink outlines",
    layout: "Daily plan and time comparison",
    typography: "Neo-Grotesque / Swiss Sans",
    specifics: { color: "color:high-key-daylight", typography: "type:neo-grotesque-swiss-sans", texture: "texture:tactile-paper-print-grain", layout: "layout:dense-technical-dashboard" },
    status: "Used",
    ref: { src: "asset:day-runner.png", y: 0, h: 800, alt: "Day Runner planning screen with a task column, timeline and time estimates." },
    description: "A compact task list sits beside the daily plan. A timeline and circular chart compare planned time with actual time.",
    ask: "Use a warm graph-paper background, cream cards, mustard tabs, ink outlines and a color-coded timeline beside the task list.",
    project: {
      slice: { src: "asset:day-runner.png", y: 0, h: 800, alt: "Day Runner planning screen with a task column, timeline and time estimates." },
      title: "Day Runner Desktop & Server",
      date: "Nov–Dec 2026",
    },
  },
];

function shuffle<T>(items: T[]): T[] {
  const next = items.slice();
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = next[i];
    next[i] = next[j];
    next[j] = swap;
  }
  return next;
}

function Crop({ slice }: { slice: Slice }) {
  return (
    <div
      style={{
        overflow: "hidden",
        position: "relative",
        width: "100%",
        aspectRatio: W + " / " + slice.h,
        borderRadius: 12,
      }}
    >
      <div style={{ width: "100%", marginTop: (-slice.y / W) * 100 + "%" }}>
        <CatalogImage src={slice.src} alt={slice.alt} />
      </div>
    </div>
  );
}

function Pill({ label, strong }: { label: string; strong?: boolean }) {
  const theme = useCatalogTheme();
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 9px",
        borderRadius: 999,
        border: "1px solid " + (strong ? theme.border.default : theme.border.subtle),
        color: strong ? theme.text.primary : theme.text.secondary,
        fontSize: 12,
        lineHeight: "18px",
        letterSpacing: "0.01em",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

function attributeRows(card: Card, names: Record<string, string>): { label: string; type: string; detail: string }[] {
  const nameOf = (id: string) => names[id] ?? DEFAULT_NAMES[id] ?? id;
  return [
    { label: "Color & Light", type: nameOf(card.specifics.color), detail: card.color },
    { label: "Typography", type: nameOf(card.specifics.typography), detail: card.typography },
    { label: "Texture & Material", type: nameOf(card.specifics.texture), detail: card.texture },
    { label: "Hierarchy & Layout", type: nameOf(card.specifics.layout), detail: card.layout },
  ];
}

type ExampleLink = { title: string; href: string };

function exampleLinks(name: string, source?: string, sourceLabel?: string): ExampleLink[] {
  const query = encodeURIComponent(name);
  const links: ExampleLink[] = [];
  if (source) links.push({ title: sourceLabel ? "Source · " + sourceLabel : "Source", href: source });
  links.push(
    { title: "Are.na", href: "https://www.are.na/search?q=" + query },
    { title: "Cosmos", href: "https://www.cosmos.so/search?q=" + query },
    { title: "Behance", href: "https://www.behance.net/search/projects?search=" + query },
    { title: "Dribbble", href: "https://dribbble.com/search?q=" + query },
    { title: "Awwwards", href: "https://www.awwwards.com/inspiration/search?text=" + query },
  );
  return links;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      (document.querySelector("dialog[open]") ?? document.body).appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function stylePrompt(card: Card): string {
  return card.ask;
}

function styleBrief(card: Card, names: Record<string, string>): string {
  const rows = attributeRows(card, names)
    .map((row) => row.label + ": " + row.type + " · " + row.detail)
    .join("\n");
  const reference = card.source
    ? (card.sourceLabel ? card.sourceLabel + " — " : "") + card.source
    : card.ref.alt;
  return [
    "Name: " + card.name,
    "Section: " + card.section,
    rows,
    "Description: " + card.description,
    "Reference: " + reference,
  ].join("\n");
}

function specificsPrompt(name: string, definition: string): string {
  return name + " — " + definition;
}

function specificsBrief(name: string, groupName: string, definition: string, reference: string): string {
  return [
    "Name: " + name,
    "Section: Specifics",
    "Dimension: " + groupName,
    "Description: " + definition,
    "Reference: " + reference,
  ].join("\n");
}

function CardActions({
  prompt,
  brief,
  examples,
}: {
  prompt: string;
  brief: string;
  examples: ExampleLink[];
}) {
  const theme = useCatalogTheme();
  const [copied, setCopied] = useState<"prompt" | "design" | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flash = (kind: "prompt" | "design") => {
    setCopied(kind);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1800);
  };

  const stop = (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    event.stopPropagation();
  };

  const buttonStyle = (pressed: boolean): CSSProperties => ({
    appearance: "none",
    border: "1px solid " + theme.border.default,
    background: pressed ? theme.text.primary : theme.bg.base,
    color: pressed ? theme.bg.base : theme.text.primary,
    borderRadius: 999,
    padding: "6px 11px",
    cursor: "pointer",
    fontSize: 12,
    lineHeight: "16px",
    fontWeight: 600,
    letterSpacing: "0.01em",
  });

  return (
    <div
      className="card-actions"
      data-card-actions="open"
      onClick={stop}
      onKeyDown={stop}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button
          type="button"
          className="card-action"
          data-action="copy-prompt"
          onClick={async (event) => {
            event.stopPropagation();
            if (await copyText(prompt)) flash("prompt");
          }}
          style={buttonStyle(copied === "prompt")}
        >
          {copied === "prompt" ? "Copied" : "Copy Prompt"}
        </button>
        <button
          type="button"
          className="card-action"
          data-action="copy-design"
          onClick={async (event) => {
            event.stopPropagation();
            if (await copyText(brief)) flash("design");
          }}
          style={buttonStyle(copied === "design")}
        >
          {copied === "design" ? "Copied" : "Copy Design"}
        </button>
        <button
          type="button"
          className="card-action"
          data-action="view-examples"
          aria-expanded={showExamples}
          onClick={(event) => {
            event.stopPropagation();
            setShowExamples((value) => !value);
          }}
          style={buttonStyle(false)}
        >
          View More Examples
        </button>
      </div>
      {copied ? (
        <div className="copied-chip" role="status">
          Copied
        </div>
      ) : null}
      {showExamples ? (
        <div className="example-links" data-examples="open">
          {examples.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
              style={{
                color: theme.text.primary,
                textDecoration: "none",
                borderBottom: "1px solid " + theme.border.default,
                fontSize: 13,
                lineHeight: "20px",
              }}
            >
              {link.title} ↗
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StyleCard({ card, names }: { card: Card; names: Record<string, string> }) {
  const theme = useCatalogTheme();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const origin = useRef<HTMLDivElement>(null);
  const image = <Crop slice={card.ref} />;
  const pick = <CartPick item={{id:card.id, name:card.name, group:card.section, prompt:stylePrompt(card)}} />;
  const tags = (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
          {card.media.map((m) => (
            <Pill key={m} label={m} strong />
          ))}
          {(card.tags ?? []).map((t) => (
            <Pill key={t} label={t} />
          ))}
          {card.status !== "Not Yet Used" ? (
            <Pill label={card.status} />
          ) : null}
        </div>
  );
  const toggle = () => {
    setOpen((value) => !value);
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  const cardStyle: CSSProperties = {
    breakInside: "avoid",
    display: "inline-block",
    width: "100%",
    marginBottom: 32,
    cursor: "pointer",
    transition: "transform 160ms ease",
    transform: hover ? "translateY(-2px)" : "none",
  };

  return (
    <>
    <div
      className="cart-host"
      style={cardStyle}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      data-card-id={card.id}
      data-card-open={open ? "true" : "false"}
      onClick={toggle}
      onKeyDown={onKey}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div ref={origin}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: hover ? theme.shadow : theme.dark ? "none" : "0 1px 2px rgba(0,0,0,0.05)",
          transition: "box-shadow 160ms ease",
        }}
      >
        {pick}
        {image}
      </div>
      <div className="style-headline" style={{marginTop:12}}>{card.name}</div>
      {tags}
    </div>
    {open && <DesignView origin={origin} image={image} aspect={W/card.ref.h} title={card.name} onClose={() => setOpen(false)}>
      {pick}
      {tags}
        {card.amplifies ? (
          <div style={{ marginTop: 4, fontSize: 13, lineHeight: "20px", color: theme.text.secondary }}>
            {"Amplifies · " + card.amplifies}
          </div>
        ) : null}
          <div style={{ marginTop: 10 }}>
            <p style={{ margin: 0, fontSize: 14, lineHeight: "21px", color: theme.text.secondary }}>{card.description}</p>
            <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 10, rowGap: 3, fontSize: 12, lineHeight: "18px", color: theme.text.secondary }}>
              {attributeRows(card, names).map((row) => (
                <Fragment key={row.label}>
                  <span style={{ opacity: 0.75, whiteSpace: "nowrap" }}>{row.label}</span>
                  <span>
                    <span style={{ color: theme.text.primary, fontWeight: 500 }}>{row.type}</span>
                    <span style={{ opacity: 0.8 }}>{" · " + row.detail}</span>
                  </span>
                </Fragment>
              ))}
            </div>
            <div style={{ marginTop: 6, fontSize: 13, lineHeight: "20px", color: theme.text.secondary }}>
              <span style={{ fontWeight: 600 }}>Ask for: </span>
              {card.ask}
            </div>
            {card.source ? (
              <div
                style={{ marginTop: 8 }}
                onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
                onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => event.stopPropagation()}
              >
                <a
                  href={card.source}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "baseline",
                    gap: 8,
                    color: theme.text.primary,
                    textDecoration: "none",
                    fontSize: 13,
                    lineHeight: "20px",
                    borderBottom: "1px solid " + theme.border.default,
                  }}
                >
                  <span>Source ↗</span>
                  {card.sourceLabel ? (
                    <span style={{ color: theme.text.secondary }}>{card.sourceLabel}</span>
                  ) : null}
                </a>
              </div>
            ) : null}
          </div>
          <CardActions
            prompt={stylePrompt(card)}
            brief={styleBrief(card, names)}
            examples={exampleLinks(card.name, card.source, card.sourceLabel)}
          />
      {card.project && card.status !== "Not Yet Used" && (
        <section className="my-work">
          <h3>My work · {card.project.title}</h3>
          <p>{card.project.date}</p>
          {card.project.slice.src !== card.ref.src || card.project.slice.y !== card.ref.y ? <Crop slice={card.project.slice} /> : null}
        </section>
      )}
    </DesignView>}
    </>
  );
}

const NAMES_KEY = "design-catalog-01-specifics-names";

type CatalogNamesResult =
  | { mode: "server"; names: Record<string, string>; canEdit: boolean }
  | { mode: "local" };

async function fetchCatalogNames(): Promise<CatalogNamesResult> {
  if (location.protocol === "file:") return { mode: "local" };
  let response: Response;
  try {
    response = await fetch("/api/names", { credentials: "same-origin" });
  } catch {
    return { mode: "local" };
  }
  const type = response.headers.get("content-type") ?? "";
  if (!response.ok || !type.includes("application/json")) return { mode: "local" };
  try {
    const data = (await response.json()) as { names?: Record<string, string>; canEdit?: boolean };
    return { mode: "server", names: data.names ?? {}, canEdit: Boolean(data.canEdit) };
  } catch {
    return { mode: "local" };
  }
}

type SpecificType = {
  id: string;
  name: string;
  definition: string;
};

type SpecificGroup = {
  id: string;
  name: string;
  note: string;
  types: SpecificType[];
};

const SPECIFICS: SpecificGroup[] = [
  {
    id: "group:layout",
    name: "Visual Hierarchy & Layout",
    note: "Ways of arranging emphasis, from strict grids to narrative sequences.",
    types: [
      { id: "layout:modular-swiss-bento-grid", name: "Modular Swiss / Bento Grid", definition: "A disciplined modular grid of aligned blocks or tiles with consistent gaps." },
      { id: "layout:editorial-magazine-asymmetric", name: "Editorial Magazine / Asymmetric", definition: "Off-center compositions with generous whitespace and magazine-like pacing." },
      { id: "layout:single-subject-hero-gallery", name: "Single-Subject Hero / Gallery", definition: "One dominant subject presented large, with everything else kept quiet around it." },
      { id: "layout:spatial-diagram-isometric", name: "Spatial Diagram / Isometric", definition: "Diagrams, isometric or axonometric views, and spatial scenes that explain structure." },
      { id: "layout:dense-technical-dashboard", name: "Dense Technical Dashboard", definition: "Compact, information-rich panels, labels, and readouts organized for scanning." },
      { id: "layout:narrative-scroll-storyboard", name: "Narrative Scroll / Storyboard", definition: "A sequence of frames or sections that tells a story step by step." },
    ],
  },
  {
    id: "group:color",
    name: "Color & Light",
    note: "Combine hue harmony, saturation, tonal range, treatment and light quality.",
    types: colorGuide.flatMap(section => section.entries),
  },
  {
    id: "group:type",
    name: "Typography",
    note: "Letterform families and voices a style can speak in.",
    types: [
      { id: "type:humanist-renaissance-serif", name: "Humanist / Renaissance Serif", definition: "Classic book type with moderate contrast, bracketed serifs, and a warm, readable rhythm." },
      { id: "type:high-contrast-modern-serif", name: "High-Contrast Modern Serif", definition: "Dramatic thick-to-thin strokes, hairline serifs, and vertical stress for elegant display." },
      { id: "type:neo-grotesque-swiss-sans", name: "Neo-Grotesque / Swiss Sans", definition: "Neutral, even-stroke sans serifs with closed apertures, built for grids and interfaces." },
      { id: "type:broadsheet-condensed-display", name: "Broadsheet / Condensed Display", definition: "Bold, narrow banner headlines and masthead lettering that pack weight into tight columns." },
      { id: "type:technical-monospace", name: "Technical Monospace", definition: "Fixed-width type for code, labels, notation, and engineered annotations." },
      { id: "type:kinetic-expressive-display", name: "Kinetic / Expressive Display", definition: "Oversized, characterful letterforms that act as the hero, often stretched, stacked, or set in motion." },
    ],
  },
  {
    id: "group:texture",
    name: "Texture & Material",
    note: "Surfaces and materials that give a style its physical feel.",
    types: [
      { id: "texture:flat-crisp-vector", name: "Flat Crisp Vector", definition: "Clean, untextured fills and sharp edges, from flat illustration to hairline UI." },
      { id: "texture:tactile-paper-print-grain", name: "Tactile Paper & Print Grain", definition: "Paper fiber, letterpress impression, halftone, and print grain that feel handled." },
      { id: "texture:sculptural-matte-clay-felt", name: "Sculptural Matte Clay & Felt", definition: "Soft matte sculpted surfaces such as clay, plasticine, wool, and felt." },
      { id: "texture:translucent-glass-refraction", name: "Translucent Glass & Refraction", definition: "See-through glass and refraction, with light bending through fluted or clear material." },
      { id: "texture:frosted-diffused-glass", name: "Frosted & Diffused Glass", definition: "Etched or sandblasted glass that softens what sits behind it into a pale blur." },
      { id: "texture:brushed-metal-hardware", name: "Brushed Metal & Hardware", definition: "Machined metal, brushed finishes, and precise hardware surfaces." },
      { id: "texture:liquid-chrome", name: "Liquid Chrome", definition: "Mirror-polished metal folded into flowing, high-contrast reflections." },
      { id: "texture:matte-polymer-molded-plastic", name: "Matte Polymer & Molded Plastic", definition: "Soft-touch molded plastic and matte polymer shells, as on industrial product design." },
      { id: "texture:glossy-lacquer-ceramic-glaze", name: "Glossy Lacquer & Ceramic Glaze", definition: "High-gloss lacquer and running ceramic glaze with deep color and specular shine." },
      { id: "texture:holographic-foil", name: "Holographic Foil", definition: "Iridescent foil that shifts through spectral color as the viewing angle changes." },
      { id: "texture:cotton-rag-paper", name: "Cotton Rag Paper", definition: "Soft cotton-rag sheet with a quiet laid fiber and deckled, handmade edges." },
      { id: "texture:woven-linen-fabric", name: "Woven Linen & Fabric", definition: "Visible weave of linen and cloth, with a calm, tactile textile grain." },
      { id: "texture:raw-concrete-stone", name: "Raw Concrete & Stone", definition: "Cast concrete and stone surfaces, mottled, mineral, and slightly uneven." },
      { id: "texture:raw-pixel-lo-fi-raster", name: "Raw Pixel & Lo-Fi Raster", definition: "Visible pixel grids, bitmap edges, and retro raster or OS-chrome artifacts." },
      { id: "texture:gradient-surface-textures", name: "Gradient Surface Textures", definition: "Sujin K’s study of one 5-stop palette (#FFF0DC, #FF8F2B, #E8382C, #1F4BFF, #07080F) across 10 surfaces: Clean, Grain, Dither, Halftone, Smoke, Ribbed Glass, Silk, Pixel, Liquid Metal, and Thread. Perfectly smooth gradients read as plastic AI; a real optical or print surface layer makes a gradient feel tactile and alive. Textured gradients over flat smooth ones. Source: sujin.tech/prompts/gradients · x.com/SujinBuilds/status/2137077635113254967." },
    ],
  },

];

const DEFAULT_NAMES: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const group of SPECIFICS) {
    map[group.id] = group.name;
    for (const t of group.types) map[t.id] = t.name;
  }
  return map;
})();

function readStoredNames(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(NAMES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string" && value.trim() && key in DEFAULT_NAMES && value !== DEFAULT_NAMES[key]) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}


const NAV_KEY = "design-catalog-01-nav-state";

const MEDIA_FILTERS: Medium[] = ["Web", "Video", "UX"];

type NavState = { section: Section; group: string; media: Medium[]; custom: boolean };

function canonicalMedia(media: Medium[]): Medium[] {
  return MEDIA_FILTERS.filter((item) => media.includes(item));
}

function parseMediaSlug(raw: string): { media: Medium[]; custom: boolean } | null {
  if (!raw) return { media: [], custom: false };
  const parts = raw.split("+").map((part) => part.trim().toLowerCase()).filter(Boolean);
  if (parts.length === 0) return { media: [], custom: false };
  if (parts.includes("custom")) {
    if (parts.length !== 1) return null;
    return { media: [], custom: true };
  }
  const media: Medium[] = [];
  for (const part of parts) {
    const match = MEDIA_FILTERS.find((item) => item.toLowerCase() === part);
    if (!match) return null;
    if (!media.includes(match)) media.push(match);
  }
  return { media: canonicalMedia(media), custom: false };
}

const GROUP_BY_SLUG: Record<string, string> = {
  "specifics/color-light": "group:color",
  "specifics/typography": "group:type",
  "specifics/texture-material": "group:texture",
  "specifics/hierarchy-layout": "group:layout",
};

function slugOf(section: Section, group: string, media: Medium[] = [], custom = false): string {
  if (section === "Motion & Timing") return "motion";
  if (section === "Specifics") {
    if (group === "group:type") return "specifics/typography";
    if (group === "group:texture") return "specifics/texture-material";
    if (group === "group:layout") return "specifics/hierarchy-layout";
    return "specifics/color-light";
  }
  if (custom) return "styles/custom";
  const selected = canonicalMedia(media);
  if (selected.length === 0) return "styles";
  return "styles/" + selected.map((item) => item.toLowerCase()).join("+");
}

function parseSlug(raw: string | null): NavState | null {
  if (!raw) return null;
  let slug = raw.replace(/^#/, "").trim().toLowerCase();
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // Keep the raw slug if it is not valid percent-encoding.
  }
  if (slug === "styles") return { section: "Styles", group: "group:layout", media: [], custom: false };
  if (slug.startsWith("styles/")) {
    const parsed = parseMediaSlug(slug.slice("styles/".length));
    if (!parsed) return null;
    return { section: "Styles", group: "group:layout", media: parsed.media, custom: parsed.custom };
  }
  if (slug === "motion" || slug === "motion-timing") return { section: "Motion & Timing", group: "group:layout", media: [], custom: false };
  if (slug === "specifics") return { section: "Specifics", group: "group:layout", media: [], custom: false };
  const group = GROUP_BY_SLUG[slug];
  if (group) return { section: "Specifics", group, media: [], custom: false };
  return null;
}

function readStoredSlug(kind: "local" | "session"): string | null {
  try {
    const store = kind === "local" ? window.localStorage : window.sessionStorage;
    return store.getItem(NAV_KEY);
  } catch {
    return null;
  }
}

function readNavState(): NavState {
  let hash = "";
  try {
    hash = window.location.hash || "";
  } catch {
    hash = "";
  }
  const fromHash = parseSlug(hash);
  if (fromHash) return fromHash;
  const fromLocal = parseSlug(readStoredSlug("local"));
  if (fromLocal) return fromLocal;
  const fromSession = parseSlug(readStoredSlug("session"));
  if (fromSession) return fromSession;
  return { section: "Styles", group: "group:layout", media: [], custom: false };
}

function persistNavState(section: Section, group: string, media: Medium[] = [], custom = false) {
  const slug = slugOf(section, group, media, custom);
  const nextHash = "#" + slug;
  try {
    if (window.location.hash !== nextHash) {
      window.location.hash = slug;
    }
  } catch {
    try {
      window.history.pushState(null, "", nextHash);
    } catch {
      // Hash updates can fail in restricted environments.
    }
  }
  try {
    window.localStorage.setItem(NAV_KEY, slug);
  } catch {
    // Storage unavailable: navigation still works for this session.
  }
  try {
    window.sessionStorage.setItem(NAV_KEY, slug);
  } catch {
    // Session storage unavailable.
  }
}

function writeStoredNames(names: Record<string, string>) {
  try {
    if (Object.keys(names).length === 0) window.localStorage.removeItem(NAMES_KEY);
    else window.localStorage.setItem(NAMES_KEY, JSON.stringify(names));
  } catch {
    // Storage unavailable: keep the change for this session only.
  }
}

function Renamable({
  id,
  value,
  onRename,
  variant,
  canEdit,
}: {
  id: string;
  value: string;
  onRename: (id: string, next: string) => void;
  variant: "group" | "type";
  canEdit: boolean;
}) {
  const theme = useCatalogTheme();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [hover, setHover] = useState(false);
  const cancelled = useRef(false);

  const fontSize = variant === "group" ? 28 : 21;
  const lineHeight = variant === "group" ? "32px" : "25px";

  const start = () => {
    cancelled.current = false;
    setDraft(value);
    setEditing(true);
  };

  const commit = () => {
    if (cancelled.current) {
      cancelled.current = false;
      setEditing(false);
      return;
    }
    setEditing(false);
    const next = draft.trim();
    if (next && next !== value) onRename(id, next);
  };

  if (!canEdit) {
    return (
      <div
        style={{
          fontSize,
          lineHeight,
          fontFamily: "var(--display-font)",
          fontWeight: 400,
          letterSpacing: 0,
          color: theme.text.primary,
        }}
      >
        {value}
      </div>
    );
  }

  if (editing) {
    return (
      <input
        autoFocus
        value={draft}
        aria-label={"Rename " + value}
        onClick={(event: MouseEvent<HTMLInputElement>) => event.stopPropagation()}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
        onBlur={() => commit()}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          event.stopPropagation();
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          } else if (event.key === "Escape") {
            event.preventDefault();
            cancelled.current = true;
            setEditing(false);
          }
        }}
        style={{
          font: "inherit",
          fontSize,
          lineHeight,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: theme.text.primary,
          background: theme.bg.subtle,
          border: "1px solid " + theme.border.default,
          borderRadius: 6,
          padding: "1px 6px",
          width: "100%",
          maxWidth: 420,
          outline: "none",
        }}
      />
    );
  }

  return (
    <span
      style={{ display: "inline-flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={(event: MouseEvent<HTMLSpanElement>) => event.stopPropagation()}
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) => event.stopPropagation()}
    >
      <button
        type="button"
        onClick={start}
        title="Click to rename"
        style={{
          appearance: "none",
          border: "none",
          background: "transparent",
          padding: 0,
          margin: 0,
          cursor: "text",
          textAlign: "left",
          font: "inherit",
          fontSize,
          lineHeight,
          fontFamily: "var(--display-font)",
          fontWeight: 400,
          letterSpacing: 0,
          color: theme.text.primary,
        }}
      >
        {value}
      </button>
      <button
        type="button"
        onClick={start}
        aria-label={"Rename " + value}
        style={{
          appearance: "none",
          border: "none",
          background: "transparent",
          padding: 0,
          cursor: "pointer",
          font: "inherit",
          fontSize: 11,
          lineHeight: "16px",
          color: theme.text.secondary,
          opacity: hover ? 0.9 : 0.4,
          transition: "opacity 140ms ease",
        }}
      >
        Rename
      </button>
    </span>
  );
}

const TEXTURE_SLICES: Record<string, Slice> = {
  "texture:flat-crisp-vector": { src: "asset:ref-flat-vector.jpg", y: 0, h: 1600, alt: "Kurzgesagt poster of flat geometric icons arranged around a small Earth on a deep blue field." },
  "texture:tactile-paper-print-grain": { src: "asset:ref-paper-cut.jpg", y: 2778, h: 675, alt: "Open risograph zine with blue and pink soy-ink illustrations, halftone texture, and cream paper." },
  "texture:sculptural-matte-clay-felt": { src: "asset:ref-flat-vector.jpg", y: 4475, h: 896, alt: "Matte white clay render of a quiet interior, with soft daylight, arches, a sofa, and a small tree." },
  "texture:translucent-glass-refraction": { src: "asset:tex-sprite-a.jpg", y: 0, h: 750, alt: "Fluted ribbed glass panel catching diagonal bands of light, a translucent architectural glass surface." },
  "texture:frosted-diffused-glass": { src: "asset:tex-sprite-a.jpg", y: 750, h: 750, alt: "Office interior with frosted glass partitions that diffuse the view into a soft pale band." },
  "texture:brushed-metal-hardware": { src: "asset:tex-sprite-a.jpg", y: 1500, h: 750, alt: "Brushed aluminium sheet with fine linear grain and a soft diagonal highlight." },
  "texture:liquid-chrome": { src: "asset:tex-sprite-a.jpg", y: 2250, h: 750, alt: "Liquid chrome surface folded into glossy black and silver waves of mirror reflection." },
  "texture:matte-polymer-molded-plastic": { src: "asset:tex-sprite-a.jpg", y: 3000, h: 750, alt: "Braun SK 4 record player with a matte white molded-plastic body, wood sides, and a clear lid." },
  "texture:glossy-lacquer-ceramic-glaze": { src: "asset:tex-sprite-b.jpg", y: 0, h: 750, alt: "Glossy blue ceramic glaze running in streaks down the shoulder of a glazed vessel." },
  "texture:holographic-foil": { src: "asset:tex-sprite-b.jpg", y: 750, h: 750, alt: "Holographic foil sheet flashing green, orange, red, and violet across a cracked metallic surface." },
  "texture:cotton-rag-paper": { src: "asset:tex-sprite-b.jpg", y: 1500, h: 750, alt: "Cotton rag paper sheet with a soft laid fiber texture and a deckled edge." },
  "texture:woven-linen-fabric": { src: "asset:tex-sprite-b.jpg", y: 2250, h: 750, alt: "Natural linen fabric with a visible woven textile grain in warm beige." },
  "texture:raw-concrete-stone": { src: "asset:tex-sprite-b.jpg", y: 3000, h: 750, alt: "Raw concrete surface with mottled grey mineral texture and slight tonal variation." },
  "texture:raw-pixel-lo-fi-raster": { src: "asset:ref-claymation.jpg", y: 675, h: 952, alt: "Isometric pixel-art village with timber houses, a cart, and a limited retro palette." },
  "texture:gradient-surface-textures": { src: "asset:sujin-gradient-surfaces.jpg", y: 0, h: 750, alt: "Sujin K gradient surface study: the same cream, orange, red, blue, and near-black palette shown as ten vertical strips labeled Clean, Grain, Dither, Halftone, Smoke, Ribbed Glass, Silk, Pixel, Liquid Metal, and Thread." },
};

function TextureSpecimen({ slice }: { slice: Slice }) {
  const ratio = slice.h / W;
  const coverWidth = Math.max(1, 0.625 / ratio) * 100;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: coverWidth + "%", flex: "0 0 auto" }}>
        <Crop slice={slice} />
      </div>
    </div>
  );
}

function LayoutSpecimen({ id }: { id: string }) {
  const theme = useCatalogTheme();
  const ink = theme.text.primary;
  const line = theme.border.default;
  const fill = theme.bg.base;
  const soft = theme.bg.subtle;
  const common: CSSProperties = { width: "100%", height: "100%", display: "block" };
  const stroke = { stroke: line, strokeWidth: 1.5, fill } as const;

  if (id === "layout:modular-swiss-bento-grid") {
    return (
      <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
        <rect x="24" y="24" width="200" height="160" rx="8" {...stroke} />
        <rect x="236" y="24" width="104" height="76" rx="8" {...stroke} />
        <rect x="352" y="24" width="104" height="76" rx="8" {...stroke} />
        <rect x="236" y="112" width="220" height="72" rx="8" {...stroke} />
        <rect x="24" y="196" width="104" height="80" rx="8" {...stroke} />
        <rect x="140" y="196" width="160" height="80" rx="8" {...stroke} />
        <rect x="312" y="196" width="144" height="80" rx="8" {...stroke} />
        <rect x="44" y="48" width="110" height="14" rx="3" fill={ink} opacity={0.75} />
        <rect x="44" y="72" width="150" height="6" rx="3" fill={ink} opacity={0.25} />
        <rect x="252" y="128" width="80" height="8" rx="3" fill={ink} opacity={0.45} />
      </svg>
    );
  }
  if (id === "layout:editorial-magazine-asymmetric") {
    return (
      <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
        <rect x="28" y="30" width="250" height="22" rx="3" fill={ink} opacity={0.85} />
        <rect x="28" y="62" width="170" height="8" rx="3" fill={ink} opacity={0.35} />
        <rect x="28" y="92" width="270" height="176" rx="4" fill={soft} stroke={line} strokeWidth={1.5} />
        <rect x="330" y="92" width="120" height="6" rx="3" fill={ink} opacity={0.5} />
        <rect x="330" y="108" width="104" height="6" rx="3" fill={ink} opacity={0.3} />
        <rect x="330" y="124" width="112" height="6" rx="3" fill={ink} opacity={0.3} />
        <rect x="330" y="140" width="80" height="6" rx="3" fill={ink} opacity={0.3} />
        <line x1="330" y1="170" x2="450" y2="170" stroke={line} strokeWidth={1.5} />
        <rect x="330" y="186" width="96" height="6" rx="3" fill={ink} opacity={0.3} />
        <rect x="330" y="202" width="110" height="6" rx="3" fill={ink} opacity={0.3} />
        <rect x="330" y="218" width="70" height="6" rx="3" fill={ink} opacity={0.3} />
      </svg>
    );
  }
  if (id === "layout:single-subject-hero-gallery") {
    return (
      <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
        <rect x="150" y="40" width="180" height="190" rx="6" fill={soft} stroke={line} strokeWidth={1.5} />
        <circle cx="240" cy="120" r="44" fill={ink} opacity={0.18} />
        <rect x="196" y="246" width="88" height="8" rx="3" fill={ink} opacity={0.6} />
        <rect x="212" y="262" width="56" height="5" rx="2.5" fill={ink} opacity={0.25} />
      </svg>
    );
  }
  if (id === "layout:spatial-diagram-isometric") {
    return (
      <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
        <polygon points="200,70 290,118 200,166 110,118" fill={soft} stroke={ink} strokeOpacity={0.6} strokeWidth={1.5} />
        <polygon points="110,118 200,166 200,262 110,214" fill={fill} stroke={ink} strokeOpacity={0.6} strokeWidth={1.5} />
        <polygon points="290,118 200,166 200,262 290,214" fill={soft} stroke={ink} strokeOpacity={0.6} strokeWidth={1.5} />
        <line x1="290" y1="96" x2="380" y2="60" stroke={ink} strokeOpacity={0.5} strokeWidth={1.5} />
        <circle cx="290" cy="96" r="3.5" fill={ink} opacity={0.7} />
        <rect x="384" y="50" width="64" height="8" rx="3" fill={ink} opacity={0.45} />
        <line x1="110" y1="236" x2="48" y2="262" stroke={ink} strokeOpacity={0.5} strokeWidth={1.5} />
        <circle cx="110" cy="236" r="3.5" fill={ink} opacity={0.7} />
        <rect x="20" y="268" width="56" height="8" rx="3" fill={ink} opacity={0.45} />
      </svg>
    );
  }
  if (id === "layout:dense-technical-dashboard") {
    return (
      <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
        <rect x="16" y="16" width="70" height="268" rx="6" fill={soft} stroke={line} strokeWidth={1.5} />
        {[40, 62, 84, 106, 128].map((y) => (
          <rect key={y} x="30" y={y} width="42" height="6" rx="3" fill={ink} opacity={0.3} />
        ))}
        {[100, 192, 284, 376].map((x) => (
          <g key={x}>
            <rect x={x} y="16" width="84" height="52" rx="6" {...stroke} />
            <rect x={x + 10} y="28" width="30" height="5" rx="2.5" fill={ink} opacity={0.3} />
            <rect x={x + 10} y="42" width="48" height="12" rx="3" fill={ink} opacity={0.7} />
          </g>
        ))}
        <rect x="100" y="80" width="360" height="110" rx="6" {...stroke} />
        <polyline points="116,170 160,140 204,152 248,112 292,126 336,96 380,108 444,86" fill="none" stroke={ink} strokeOpacity={0.7} strokeWidth={2} />
        {[204, 226, 248, 270].map((y) => (
          <g key={y}>
            <rect x="100" y={y} width="360" height="16" rx="3" fill={soft} />
            <rect x="110" y={y + 5} width="90" height="6" rx="3" fill={ink} opacity={0.35} />
            <rect x="230" y={y + 5} width="60" height="6" rx="3" fill={ink} opacity={0.25} />
            <rect x="330" y={y + 5} width="70" height="6" rx="3" fill={ink} opacity={0.25} />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 300" style={common} aria-hidden="true">
      {[0, 1, 2].map((i) => {
        const x = 28 + i * 150;
        return (
          <g key={i}>
            <rect x={x} y="60" width="124" height="150" rx="6" fill={i === 1 ? soft : fill} stroke={line} strokeWidth={1.5} />
            <circle cx={x + 62} cy="120" r={22 + i * 6} fill={ink} opacity={0.18 + i * 0.12} />
            <rect x={x + 16} y="226" width="92" height="6" rx="3" fill={ink} opacity={0.35} />
            <text x={x + 10} y="50" fontSize="12" fill={ink} opacity={0.5}>{String(i + 1).padStart(2, "0")}</text>
          </g>
        );
      })}
      <line x1="152" y1="135" x2="178" y2="135" stroke={ink} strokeOpacity={0.5} strokeWidth={1.5} />
      <line x1="302" y1="135" x2="328" y2="135" stroke={ink} strokeOpacity={0.5} strokeWidth={1.5} />
    </svg>
  );
}

function TypeSpecimen({ id }: { id: string }) {
  const theme = useCatalogTheme();
  const stage: CSSProperties = {
    position: "absolute",
    inset: 0,
    background: theme.bg.subtle,
    color: theme.text.primary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    padding: "0 24px",
    boxSizing: "border-box",
  };
  if (id === "type:humanist-renaissance-serif") {
    return (
      <div style={{ ...stage, fontFamily: "Georgia, 'Times New Roman', serif", flexDirection: "column", gap: 4 }}>
        <div style={{ fontSize: 96, lineHeight: "100px", letterSpacing: "-0.01em" }}>Aa Bb</div>
        <div style={{ fontSize: 24, lineHeight: "30px", fontStyle: "italic", opacity: 0.8 }}>the quiet art of the book</div>
      </div>
    );
  }
  if (id === "type:high-contrast-modern-serif") {
    return (
      <div style={{ ...stage, fontFamily: "'Bodoni MT', Didot, 'Bodoni 72', Georgia, serif", gap: 28, alignItems: "baseline" }}>
        <div style={{ fontSize: 128, lineHeight: "130px" }}>Aa</div>
        <div style={{ fontSize: 64, lineHeight: "70px", letterSpacing: "0.02em" }}>1798</div>
      </div>
    );
  }
  if (id === "type:neo-grotesque-swiss-sans") {
    return (
      <div
        data-specimen="neo-grotesque-swiss-sans"
        style={{ ...stage, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", flexDirection: "column", gap: 8 }}
      >
        <div style={{ fontSize: 92, lineHeight: "96px", fontWeight: 700, letterSpacing: "-0.04em" }}>Aa 01</div>
        <div style={{ fontSize: 22, lineHeight: "28px", fontWeight: 600, letterSpacing: "-0.01em" }}>Design Catalog — 01</div>
      </div>
    );
  }
  if (id === "type:broadsheet-condensed-display") {
    return (
      <div
        data-specimen="broadsheet-condensed-display"
        style={{ ...stage, fontFamily: "var(--display-font)", flexDirection: "column" }}
      >
        <div style={{ width: "80%", borderTop: "3px solid currentColor", borderBottom: "1px solid currentColor", padding: "6px 0 8px", textAlign: "center" }}>
          <div style={{ fontSize: "clamp(36px, 8vw, 56px)", lineHeight: 1.1, fontWeight: 400, letterSpacing: 0 }}>EDITION 01</div>
        </div>
      </div>
    );
  }
  if (id === "type:technical-monospace") {
    return (
      <div style={{ ...stage, fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 52, lineHeight: "60px", letterSpacing: "-0.01em" }}>0x4F · 12.80px</div>
        <div style={{ fontSize: 20, lineHeight: "26px", opacity: 0.6 }}>0123456789 ABCDEF</div>
      </div>
    );
  }
  return (
    <div style={{ ...stage, fontFamily: "'Arial Black', 'Helvetica Neue', Impact, sans-serif", flexDirection: "column", alignItems: "flex-start", gap: 0, fontWeight: 900 }}>
      <div style={{ fontSize: 34, lineHeight: "36px", letterSpacing: "0.08em", opacity: 0.55 }}>SCALE</div>
      <div style={{ fontSize: 64, lineHeight: "64px", letterSpacing: "-0.02em", marginLeft: 28 }}>MOTION</div>
      <div style={{ fontSize: 104, lineHeight: "100px", letterSpacing: "-0.04em", marginLeft: 72 }}>TYPE</div>
    </div>
  );
}

function Specimen({ id }: { id: string }) {
  const theme = useCatalogTheme();
  const texture = TEXTURE_SLICES[id];
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 10",
        minHeight: 240,
        overflow: "hidden",
        background: theme.bg.subtle,
        borderBottom: "1px solid " + theme.border.subtle,
      }}
    >
      {id.startsWith("type:") ? <TypeSpecimen id={id} /> : null}
      {texture ? <TextureSpecimen slice={texture} /> : null}
      {id.startsWith("layout:") ? (
        <div style={{ position: "absolute", inset: 0, padding: 12, boxSizing: "border-box", background: theme.bg.subtle }}>
          <LayoutSpecimen id={id} />
        </div>
      ) : null}
    </div>
  );
}

function TabRename({ id, value, onRename }: { id: string; value: string; onRename: (id: string, next: string) => void }) {
  const theme = useCatalogTheme();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const cancelled = useRef(false);

  const commit = () => {
    if (cancelled.current) {
      cancelled.current = false;
      setEditing(false);
      return;
    }
    setEditing(false);
    const next = draft.trim();
    if (next && next !== value) onRename(id, next);
  };

  if (editing) {
    return (
      <input
        autoFocus
        value={draft}
        aria-label={"Rename " + value}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
        onBlur={() => commit()}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          } else if (event.key === "Escape") {
            event.preventDefault();
            cancelled.current = true;
            setEditing(false);
          }
        }}
        style={{
          font: "inherit",
          fontSize: 13,
          lineHeight: "18px",
          color: theme.text.primary,
          background: theme.bg.subtle,
          border: "1px solid " + theme.border.default,
          borderRadius: 6,
          padding: "2px 6px",
          width: 200,
          outline: "none",
        }}
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        cancelled.current = false;
        setDraft(value);
        setEditing(true);
      }}
      aria-label={"Rename " + value}
      title={"Rename " + value}
      style={{
        appearance: "none",
        border: "none",
        background: "transparent",
        padding: 0,
        cursor: "pointer",
        font: "inherit",
        fontSize: 12,
        lineHeight: "18px",
        color: theme.text.secondary,
        opacity: 0.7,
      }}
    >
      Rename tab
    </button>
  );
}

function specificsReference(id: string, definition: string): string {
  return TEXTURE_SLICES[id]?.alt ?? definition;
}

function SpecificCard({
  colors,
  preview,
  prompt,
  type,
  groupName,
  name,
  onRename,
  canEdit,
}: {
  colors?: string[];
  preview?: React.ReactNode;
  prompt?: string;
  type: SpecificType;
  groupName: string;
  name: string;
  onRename: (id: string, next: string) => void;
  canEdit: boolean;
}) {
  const origin = useRef<HTMLDivElement>(null);
  const image = preview ?? <Specimen id={type.id} />;
  const request = prompt ? name + ". " + prompt : specificsPrompt(name, type.definition);
  const pick = <CartPick item={{id:prompt ? type.id + prompt : type.id, name, group:groupName, colors, prompt:request}} />;
  const theme = useCatalogTheme();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const toggle = () => setOpen((value) => !value);
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <>
    <div
      className="specifics-card cart-host"
      role="button"
      tabIndex={0}
      aria-expanded={open}
      data-card-id={type.id}
      data-card-open={open ? "true" : "false"}
      onClick={toggle}
      onKeyDown={onKey}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        breakInside: "avoid",
        display: "inline-block",
        width: "100%",
        marginBottom: 20,
        border: "1px solid " + theme.border.subtle,
        borderRadius: 14,
        overflow: "hidden",
        background: theme.bg.elevated,
        cursor: "pointer",
        transform: hover ? "translateY(-2px)" : "none",
        transition: "transform 160ms ease, box-shadow 160ms ease",
        boxShadow: hover ? theme.shadow : "none",
      }}
    >
      {pick}
      <div ref={origin}>{image}</div>
      <div style={{ padding: "14px 18px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
        <Renamable id={type.id} value={name} onRename={onRename} variant="type" canEdit={canEdit} />
        {type.id === "type:broadsheet-condensed-display" ? (
          <div data-active-catalog-font="true" style={{ fontSize: 12, lineHeight: "18px", color: theme.text.secondary, opacity: 0.8 }}>
            Active headline font · Anton
          </div>
        ) : null}
      </div>
    </div>
    {open && <DesignView origin={origin} image={image} title={name} onClose={() => setOpen(false)}>
      {pick}
      <small>{groupName}</small>
      <p>{type.definition}</p>
      {prompt && <p>{prompt}</p>}
          <CardActions
            prompt={request}
            brief={specificsBrief(name, groupName, type.definition, prompt ?? specificsReference(type.id, type.definition))}
            examples={exampleLinks(name)}
          />
    </DesignView>}
    </>
  );
}

function SpecificsView({
  names,
  onRename,
  onReset,
  activeGroup,
  onSelectGroup,
  canEdit,
}: {
  names: Record<string, string>;
  onRename: (id: string, next: string) => void;
  onReset: () => void;
  activeGroup: string;
  onSelectGroup: (id: string) => void;
  canEdit: boolean;
}) {
  const theme = useCatalogTheme();
  const nameOf = (id: string) => names[id] ?? DEFAULT_NAMES[id] ?? id;
  const customized = Object.keys(names).length > 0;
  const group = SPECIFICS.find((g) => g.id === activeGroup) ?? SPECIFICS[0];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Specifics subsection"
        style={{
          position: "sticky",
          top: "var(--header-h, 63px)",
          zIndex: 90,
          display: "flex",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: 20,
          minHeight: 60,
          boxSizing: "border-box",
          padding: "12px 24px",
          background: theme.bg.base,
          opacity: 1,
          borderBottom: "1px solid " + theme.border.subtle,
        }}
      >
        {SPECIFICS.map((g) => {
          const active = g.id === group.id;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectGroup(g.id)}
              style={{
                appearance: "none",
                border: "none",
                background: "transparent",
                padding: 0,
                margin: 0,
                cursor: "pointer",
                fontFamily: active ? "var(--display-font)" : "inherit",
                fontSize: active ? "clamp(25px, 8vw, 34px)" : 14,
                lineHeight: active ? 1.18 : "20px",
                fontWeight: active ? 400 : 500,
                letterSpacing: active ? "0" : "-0.005em",
                whiteSpace: "nowrap",
                color: active ? theme.text.primary : theme.text.secondary,
                opacity: active ? 1 : 0.8,
                transition: "font-size 260ms cubic-bezier(0.22, 1, 0.36, 1), color 260ms ease, opacity 260ms ease, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {nameOf(g.id)}
            </button>
          );
        })}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 14 }}>
          {canEdit ? <TabRename key={group.id} id={group.id} value={nameOf(group.id)} onRename={onRename} /> : null}
          {canEdit && customized ? (
            <button
              type="button"
              onClick={onReset}
              style={{
                appearance: "none",
                border: "none",
                background: "transparent",
                padding: 0,
                cursor: "pointer",
                font: "inherit",
                fontSize: 12,
                lineHeight: "18px",
                color: theme.text.secondary,
                opacity: 0.7,
              }}
            >
              Reset custom names
            </button>
          ) : null}
        </div>
      </div>
      <div style={{ padding: "20px 8px 48px" }}>
        {group.id === "group:color" ? (
          <ColorStudy render={({entry, dimension, prompt, preview, colors}) => (
            <SpecificCard key={entry.id} type={entry} groupName={nameOf(group.id) + " / " + dimension}
              name={nameOf(entry.id)} onRename={onRename} canEdit={canEdit} prompt={prompt} preview={preview} colors={colors} />
          )} />
        ) : (
        <div
          className={group.id === "group:texture" || group.id === "group:type" ? "specifics-masonry specifics-masonry-3" : "specifics-masonry"}
          data-layout={group.id === "group:texture" || group.id === "group:type" ? "masonry-3" : "masonry"}
        >
          {group.types.map((t) => (
            <SpecificCard
              key={t.id}
              type={t}
              groupName={nameOf(group.id)}
              name={nameOf(t.id)}
              onRename={onRename}
              canEdit={canEdit}
            />
          ))}
        </div>)}
      </div>
    </div>
  );
}

function ThemeToggle() {
  const theme = useCatalogTheme();
  const label = theme.dark ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      className="theme-toggle"
      data-theme-toggle={theme.dark ? "dark" : "light"}
      aria-label={label}
      title={label}
      onClick={() => toggleCatalogTheme()}
      style={{
        appearance: "none",
        border: "1px solid " + theme.border.subtle,
        cursor: "pointer",
        padding: 0, width: 36, height: 36, justifyContent: "center",
        borderRadius: 999,
        fontSize: 13,
        lineHeight: "18px",
        fontWeight: 500,
        whiteSpace: "nowrap",
        background: theme.bg.subtle,
        color: theme.text.primary,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <svg width="19" height="19" viewBox="0 0 16 16" aria-hidden="true">
        {theme.dark ? (
          <path
            fill="currentColor"
            d="M8 1.2a.8.8 0 0 1 .8.8v1.1a.8.8 0 1 1-1.6 0V2a.8.8 0 0 1 .8-.8Zm0 10.3a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm6-4.3a.8.8 0 0 1 0 1.6h-1.1a.8.8 0 1 1 0-1.6H14ZM3.1 8a.8.8 0 0 1-.8.8H1.2a.8.8 0 1 1 0-1.6h1.1a.8.8 0 0 1 .8.8Zm8.95-4.55a.8.8 0 0 1 0 1.13l-.78.78a.8.8 0 1 1-1.13-1.13l.78-.78a.8.8 0 0 1 1.13 0ZM5.86 10.64a.8.8 0 0 1 0 1.13l-.78.78a.8.8 0 0 1-1.13-1.13l.78-.78a.8.8 0 0 1 1.13 0Zm6.19 1.91a.8.8 0 0 1-1.13 0l-.78-.78a.8.8 0 1 1 1.13-1.13l.78.78a.8.8 0 0 1 0 1.13ZM5.86 5.36a.8.8 0 0 1-1.13 0l-.78-.78A.8.8 0 0 1 5.08 3.45l.78.78a.8.8 0 0 1 0 1.13ZM8 12.7a.8.8 0 0 1 .8.8V14a.8.8 0 1 1-1.6 0v-.5a.8.8 0 0 1 .8-.8Z"
          />
        ) : (
          <path
            fill="currentColor"
            d="M9.7 1.4a6.4 6.4 0 1 0 4.9 10.7A5.2 5.2 0 0 1 9.7 1.4Z"
          />
        )}
      </svg>
    </button>
  );
}

function OwnerControls({
  canEdit,
  onUnlocked,
  onLocked,
}: {
  canEdit: boolean;
  onUnlocked: () => void;
  onLocked: () => void;
}) {
  const theme = useCatalogTheme();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const unlock = async () => {
    setError("");
    const response = await fetch("/api/owner", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key: draft }),
    });
    setDraft("");
    if (!response.ok) {
      setError("That owner key did not match.");
      return;
    }
    setOpen(false);
    onUnlocked();
  };

  const lock = async () => {
    await fetch("/api/owner", { method: "DELETE", credentials: "same-origin" });
    onLocked();
  };

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <button
        type="button"
        className="owner-toggle"
        data-owner-toggle={canEdit ? "editing" : "locked"}
        aria-label={canEdit ? "Stop editing catalog names" : "Unlock owner editing"}
        title={canEdit ? "Stop editing catalog names" : "Unlock owner editing"}
        onClick={() => {
          if (canEdit) void lock();
          else setOpen((value) => !value);
        }}
        style={{
          appearance: "none",
          border: "1px solid " + theme.border.subtle,
          cursor: "pointer",
          padding: "6px 12px",
          borderRadius: 999,
          fontSize: 13,
          lineHeight: "18px",
          fontWeight: 500,
          whiteSpace: "nowrap",
          background: theme.bg.subtle,
          color: theme.text.secondary,
        }}
      >
        {canEdit ? "Editing" : "Owner"}
      </button>
      {open && !canEdit ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void unlock();
          }}
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
        >
          <input
            type="password"
            value={draft}
            autoComplete="off"
            aria-label="Owner key"
            data-owner-key="input"
            onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
            style={{
              font: "inherit",
              fontSize: 13,
              color: theme.text.primary,
              background: theme.bg.elevated,
              border: "1px solid " + theme.border.default,
              borderRadius: 999,
              padding: "6px 10px",
              width: 148,
              outline: "none",
            }}
          />
          <button
            type="submit"
            className="owner-toggle"
            data-owner-unlock="submit"
            style={{
              appearance: "none",
              border: "1px solid " + theme.border.subtle,
              cursor: "pointer",
              padding: "6px 10px",
              borderRadius: 999,
              background: theme.bg.base,
              color: theme.text.primary,
              fontSize: 12,
            }}
          >
            Unlock
          </button>
          {error ? (
            <span data-owner-error="true" style={{ fontSize: 12, color: theme.text.secondary }}>
              {error}
            </span>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}

export default function App() {
  const theme = useCatalogTheme();
  const [section, setSection] = useState<Section>(() => readNavState().section);
  const [specificGroup, setSpecificGroup] = useState<string>(() => readNavState().group);
  const [styleMedia, setStyleMedia] = useState<Medium[]>(() => readNavState().media);
  const [styleCustom, setStyleCustom] = useState(() => readNavState().custom);
  const [names, setNames] = useState<Record<string, string>>(() => readStoredNames());
  const [canEdit, setCanEdit] = useState(false);
  const [serverMode, setServerMode] = useState(false);
  const navRef = useRef<NavState>(readNavState());
  const localOnlyRef = useRef(true);
  const headerRef = useRef<HTMLDivElement>(null);

  const loadNames = async () => {
    const data = await fetchCatalogNames();
    if (data.mode === "local") {
      localOnlyRef.current = true;
      setServerMode(false);
      setNames(readStoredNames());
      setCanEdit(true);
      return;
    }
    localOnlyRef.current = false;
    setServerMode(true);
    setNames(data.names);
    setCanEdit(data.canEdit);
    const local = readStoredNames();
    writeStoredNames(data.names);
    if (data.canEdit && Object.keys(data.names).length === 0) {
      for (const [id, name] of Object.entries(local)) {
        await fetch("/api/names", {
          method: "PUT",
          credentials: "same-origin",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ id, name }),
        });
      }
      if (Object.keys(local).length > 0) {
        const refreshed = await fetchCatalogNames();
        if (refreshed.mode === "server") {
          setNames(refreshed.names);
          writeStoredNames(refreshed.names);
        }
      }
    }
  };

  useEffect(() => {
    void loadNames();
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const apply = () => {
      document.documentElement.style.setProperty("--header-h", el.offsetHeight + "px");
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onHash = () => {
      let hash = "";
      try {
        hash = window.location.hash || "";
      } catch {
        return;
      }
      const next = parseSlug(hash);
      if (!next) return;
      const group = next.section === "Specifics" ? next.group : navRef.current.group;
      const media = next.section === "Styles" ? next.media : navRef.current.media;
      const custom = next.section === "Styles" ? next.custom : navRef.current.custom;
      navRef.current = { section: next.section, group, media, custom };
      setSection(next.section);
      if (next.section === "Specifics") setSpecificGroup(next.group);
      if (next.section === "Styles") {
        setStyleMedia(next.media);
        setStyleCustom(next.custom);
      }
      const slug = slugOf(next.section, group, media, custom);
      try {
        window.localStorage.setItem(NAV_KEY, slug);
      } catch {
        // Storage unavailable.
      }
      try {
        window.sessionStorage.setItem(NAV_KEY, slug);
      } catch {
        // Session storage unavailable.
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const selectSection = (next: Section) => {
    const group = navRef.current.group;
    const media = navRef.current.media;
    const custom = navRef.current.custom;
    navRef.current = { section: next, group, media, custom };
    setSection(next);
    persistNavState(next, group, next === "Styles" ? media : [], next === "Styles" ? custom : false);
  };

  const selectGroup = (id: string) => {
    navRef.current = { section: "Specifics", group: id, media: navRef.current.media, custom: navRef.current.custom };
    setSpecificGroup(id);
    setSection("Specifics");
    persistNavState("Specifics", id);
  };

  const toggleStyleMedia = (medium: Medium) => {
    const current = navRef.current.custom ? [] : navRef.current.media;
    const media = canonicalMedia(current.includes(medium) ? current.filter((item) => item !== medium) : [...current, medium]);
    navRef.current = { section: "Styles", group: navRef.current.group, media, custom: false };
    setSection("Styles");
    setStyleMedia(media);
    setStyleCustom(false);
    persistNavState("Styles", navRef.current.group, media, false);
  };

  const toggleStyleCustom = () => {
    const custom = !navRef.current.custom;
    navRef.current = { section: "Styles", group: navRef.current.group, media: [], custom };
    setSection("Styles");
    setStyleMedia([]);
    setStyleCustom(custom);
    persistNavState("Styles", navRef.current.group, [], custom);
  };

  const clearStyleMedia = () => {
    navRef.current = { section: "Styles", group: navRef.current.group, media: [], custom: false };
    setSection("Styles");
    setStyleMedia([]);
    setStyleCustom(false);
    persistNavState("Styles", navRef.current.group, [], false);
  };

  const rename = (id: string, next: string) => {
    if (!canEdit) return;
    const updated = { ...names };
    if (next === DEFAULT_NAMES[id]) delete updated[id];
    else updated[id] = next;
    setNames(updated);
    writeStoredNames(updated);
    if (localOnlyRef.current) return;
    void fetch("/api/names", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, name: next }),
    }).then((response) => {
      if (!response.ok) void loadNames();
    }).catch(() => {
      localOnlyRef.current = true;
      setServerMode(false);
      setCanEdit(true);
    });
  };

  const resetNames = () => {
    if (!canEdit) return;
    setNames({});
    writeStoredNames({});
    if (localOnlyRef.current) return;
    void fetch("/api/names", { method: "DELETE", credentials: "same-origin" }).then((response) => {
      if (!response.ok) void loadNames();
    }).catch(() => {
      localOnlyRef.current = true;
      setServerMode(false);
      setCanEdit(true);
    });
  };
  const [orders] = useState<Record<string, string[]>>(() => {
    const map: Record<string, string[]> = {};
    for (const d of SECTIONS) {
      map[d] = shuffle(cards.filter((card) => card.section === d).map((card) => card.id));
    }
    return map;
  });

  const byId = new Map(cards.map((card) => [card.id, card]));
  const visible = (orders[section] ?? [])
    .map((id) => byId.get(id))
    .filter((card): card is Card => Boolean(card))
    .filter((card) => {
      if (section !== "Styles") return true;
      if (styleCustom) return Boolean(card.custom);
      if (styleMedia.length === 0) return true;
      return styleMedia.some((medium) => card.media.includes(medium));
    });

  return (
    <CartProvider>
    <div className="catalog-shell" style={{ background: theme.bg.base, color: theme.text.primary, minHeight: "100vh" }}>
      <div className="asset-preload" aria-hidden="true">
        {ASSET_FILES.map((file) => (
          <img key={file} src={assetUrl("asset:" + file)} alt="" />
        ))}
      </div>
      <div
        className="catalog-header"
        ref={headerRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          borderBottom: "1px solid " + theme.border.subtle,
          background: theme.bg.base,
          opacity: 1,
        }}
      >
        <div className="catalog-masthead">Design Catalog — 01
        </div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginLeft: "auto" }}>
          <div
            role="tablist"
            aria-label="Catalog section"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              padding: 3,
              borderRadius: 999,
              background: theme.bg.subtle,
              border: "1px solid " + theme.border.subtle,
              maxWidth: "100%",
            }}
          >
            {SECTIONS.map((d) => {
              const active = d === section;
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectSection(d)}
                  style={{
                    appearance: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 13,
                    lineHeight: "18px",
                    fontWeight: active ? 600 : 500,
                    whiteSpace: "nowrap",
                    background: active ? theme.bg.base : "transparent",
                    color: active ? theme.text.primary : theme.text.secondary,
                    boxShadow: active && !theme.dark ? "0 1px 3px rgba(0,0,0,0.12)" : "none",
                    transition: "background 140ms ease, color 140ms ease",
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>
          <ThemeToggle />
          {serverMode ? (
            <OwnerControls
              canEdit={canEdit}
              onUnlocked={() => {
                void loadNames();
              }}
              onLocked={() => {
                setCanEdit(false);
              }}
            />
          ) : null}
          <DesignCart copy={copyText} />
        </div>
      </div>
      {section === "Specifics" ? (
        <div style={{ paddingTop: "var(--header-h, 63px)" }}>
          <SpecificsView
            names={names}
            onRename={rename}
            onReset={resetNames}
            activeGroup={specificGroup}
            onSelectGroup={selectGroup}
            canEdit={canEdit}
          />
        </div>
      ) : (
        <div style={{ paddingTop: "var(--header-h, 63px)" }}>
          {section === "Styles" ? (
            <div
              role="toolbar"
              aria-label="Styles medium filter"
              data-styles-filter="true"
              style={{
                position: "sticky",
                top: "var(--header-h, 63px)",
                zIndex: 90,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 8,
                minHeight: 60,
                boxSizing: "border-box",
                padding: "12px 24px",
                background: theme.bg.base,
                opacity: 1,
                borderBottom: "1px solid " + theme.border.subtle,
              }}
            >
              {MEDIA_FILTERS.map((medium) => {
                const active = !styleCustom && styleMedia.includes(medium);
                return (
                  <button
                    key={medium}
                    type="button"
                    aria-pressed={active}
                    data-medium-filter={medium.toLowerCase()}
                    onClick={() => toggleStyleMedia(medium)}
                    style={{
                      appearance: "none",
                      border: "1px solid " + (active ? theme.border.default : theme.border.subtle),
                      cursor: "pointer",
                      padding: "6px 12px",
                      borderRadius: 999,
                      fontSize: 13,
                      lineHeight: "18px",
                      fontWeight: active ? 600 : 500,
                      background: active ? theme.bg.subtle : "transparent",
                      color: active ? theme.text.primary : theme.text.secondary,
                    }}
                  >
                    {medium}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={styleCustom}
                data-medium-filter="custom"
                onClick={toggleStyleCustom}
                style={{
                  appearance: "none",
                  border: "1px solid " + (styleCustom ? theme.border.default : theme.border.subtle),
                  cursor: "pointer",
                  padding: "6px 12px",
                  borderRadius: 999,
                  fontSize: 13,
                  lineHeight: "18px",
                  fontWeight: styleCustom ? 600 : 500,
                  background: styleCustom ? theme.bg.subtle : "transparent",
                  color: styleCustom ? theme.text.primary : theme.text.secondary,
                }}
              >
                Custom
              </button>
              {styleMedia.length > 0 || styleCustom ? (
                <button
                  type="button"
                  data-medium-clear="true"
                  onClick={clearStyleMedia}
                  style={{
                    appearance: "none",
                    border: "none",
                    background: "transparent",
                    padding: "6px 4px",
                    cursor: "pointer",
                    font: "inherit",
                    fontSize: 12,
                    lineHeight: "18px",
                    color: theme.text.secondary,
                    opacity: 0.75,
                  }}
                >
                  Clear
                </button>
              ) : null}
            </div>
          ) : null}
          <div style={{ padding: "12px 16px 48px" }}>
            <div style={section === "Styles" && styleCustom
              ? { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", columnGap: 20, alignItems: "start" }
              : { columnWidth: 320, columnGap: 20 }}>
              {visible.map((card) => (
                <StyleCard key={card.id} card={card} names={names} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    </CartProvider>
  );
}
