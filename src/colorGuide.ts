export type ColorEntry = {
  id: string;
  name: string;
  definition: string;
  ask: string;
  offsets?: number[];
};

export const colorGuide: { title: string; question: string; entries: ColorEntry[] }[] = [
  {
    title: "Hue harmony",
    question: "How do the hues relate on the wheel?",
    entries: [
      { id: "color:monochrome", name: "Monochrome", offsets: [0], definition: "Keep one hue. Vary lightness or saturation to separate elements.", ask: "Use one hue for the pale background, midtone shapes and dark lettering." },
      { id: "color:analogous", name: "Analogous", offsets: [-30,0,30], definition: "Choose neighboring hues. Here the two neighbors sit 30° either side of the base.", ask: "Use the base hue for the hero and its two neighbors for supporting shapes." },
      { id: "color:complementary", name: "Complementary", offsets: [0,180], definition: "Pair the base with its opposite, 180° away. Hue contrast alone does not ensure readable text.", ask: "Keep the main field in the base hue and reserve its opposite for the primary action." },
      { id: "color:triadic", name: "Triadic", offsets: [0,120,240], definition: "Space three hues evenly, 120° apart. They form an equilateral triangle.", ask: "Let the first hue dominate. Use the other two for icons and small highlights." },
      { id: "color:split-complementary", name: "Split-complementary", offsets: [0,150,210], definition: "Replace the opposite hue with its two neighbors. Here they sit 30° either side of the opposite.", ask: "Use the base for the field and the two hues flanking its opposite for accents." },
    ],
  },
  {
    title: "Saturation",
    question: "How intense should the color feel at the same hue and HSL lightness?",
    entries: [
      { id: "color:muted", name: "Muted", definition: "Low saturation brings a hue closer to gray.", ask: "Keep the illustration muted, with only a trace of color in the large shapes." },
      { id: "color:vivid", name: "Vivid", definition: "High saturation makes the hue more intense without making it lighter.", ask: "Use vivid, highly saturated shapes against neutral margins." },
    ],
  },
  {
    title: "Tonal key",
    question: "Are most areas light or dark?",
    entries: [
      { id: "color:high-key-daylight", name: "High key", definition: "Light values cover most of the image. Small dark details can still stand out.", ask: "Build a high-key scene with pale surfaces and a few fine dark lines." },
      { id: "color:low-key-chiaroscuro-dark", name: "Low key", definition: "Dark values dominate. A small highlight can direct attention.", ask: "Keep most of the scene in shadow and light only the subject’s edge." },
    ],
  },
  {
    title: "Tonal contrast",
    question: "How far apart are the lightest and darkest values?",
    entries: [
      { id: "color:low-contrast", name: "Low tonal contrast", definition: "A narrow lightness range makes neighboring shapes blend together.", ask: "Keep background layers close in value so they recede behind the text." },
      { id: "color:high-contrast", name: "High tonal contrast", definition: "A wide gap between lights and darks separates shapes even in grayscale.", ask: "Set a near-black silhouette against a pale ground." },
    ],
  },
  {
    title: "Color treatment",
    question: "How should color cover the surface or map to an image?",
    entries: [
      { id: "color:block", name: "Color blocking", definition: "Large areas of solid color meet at sharp edges.", ask: "Divide the cover into flat blocks of color with crisp edges." },
      { id: "color:gradient", name: "Gradient", definition: "Color changes gradually across a surface. Even one hue can form a gradient.", ask: "Fade diagonally from a dark corner to a pale tint of the same hue." },
      { id: "color:duotone", name: "Duotone", definition: "Map shadows and highlights to two inks. Intermediate values mix the two.", ask: "Treat the image as a duotone with indigo shadows and peach highlights." },
    ],
  },
  {
    title: "Light quality",
    question: "How sharp should the shadow edges be?",
    entries: [
      { id: "color:soft", name: "Soft light", definition: "A large apparent light source produces gradual shadow edges.", ask: "Light from the upper left through a large diffuser. Keep shadow edges soft." },
      { id: "color:hard", name: "Hard light", definition: "A small apparent light source casts sharply defined shadows.", ask: "Use a small direct light from the upper left for a crisp cast shadow." },
    ],
  },
];