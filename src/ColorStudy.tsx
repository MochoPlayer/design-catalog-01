import { CartPick } from "./Cart";
import { useState, type ReactNode } from "react";
import { colorGuide, type ColorEntry } from "./colorGuide";

type Sample = { entry: ColorEntry; dimension: string; prompt: string; colors?: string[]; preview: ReactNode };

function wheel(hues: number[], base: number, colors: string[]) {
  const points = hues.map(h => {
    const angle = h * Math.PI / 180;
    return [60 + 49 * Math.sin(angle), 60 - 49 * Math.cos(angle)];
  });
  return <div className="hue-sample">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <polygon points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6" />
      {points.map(([x,y], i) => <circle key={i} cx={x} cy={y} r={hues[i] === base ? 7 : 5} stroke="#171717" strokeWidth="2" fill="white"/>)}
    </svg>
    <div>{hues.map(h => h + "°").join("  ·  ")}</div>
    <div style={{display:"flex", height:48, width:"100%"}}>{colors.map(background => <CartPick key={background} swatch={background} item={{id:background, name:background, group:"Swatch", colors:[background], prompt:"Use the exact color " + background + "."}} />)}</div>
  </div>;
}

function study(id: string, hue: number) {
  const hsl = (l: number, s = 48) => "hsl(" + hue + " " + s + "% " + l + "%)";
  const tones: Record<string, string[]> = {
    "color:muted": [42,56,70].map(l => hsl(l,18)),
    "color:vivid": [42,56,70].map(l => hsl(l,96)),
    "color:high-key-daylight": [96,84,66].map(l => hsl(l)),
    "color:low-key-chiaroscuro-dark": [10,22,40].map(l => hsl(l)),
    "color:low-contrast": [60,53,46].map(l => hsl(l)),
    "color:high-contrast": [94,53,12].map(l => hsl(l)),
    "color:block": [hsl(80),hsl(48),hsl(24)],
    "color:duotone": ["#21174e","linear-gradient(135deg,#ffc49d,#21174e)","radial-gradient(circle at 30% 25%,#ffc49d,#a06479 45%,#21174e 75%)"],
  };
  if (id === "color:gradient") return <div className="tone-study" style={{background:"linear-gradient(135deg,"+hsl(24)+","+hsl(80)+")"}}/>;
  const [ground, shadow, sphere] = tones[id] ?? [hsl(84,23),hsl(40,25),"radial-gradient(circle at 28% 22%,white,"+hsl(60)+" 48%,"+hsl(18)+" 85%)"];
  return <div className="tone-study" style={{background:ground}} aria-hidden="true">
    <span style={{background:shadow, filter:id === "color:soft" ? "blur(10px)" : undefined}}/>
    <span style={{background:sphere}}/>
  </div>;
}

export function ColorStudy({render}: {render: (sample: Sample) => ReactNode}) {
  const [base,setBase] = useState(220);
  return <div className="color-study">
    {colorGuide.map(({title,question,entries},index) => <section key={title}>
      <h2>{title}</h2>
      <p>{question}</p>
      {index === 0 && <label>Base hue · {base}°
        <input type="range" min="0" max="359" value={base} onChange={event => setBase(Number(event.target.value))} aria-label="Base hue" aria-valuetext={base+" degrees"} />
      </label>}
      <div className="color-cards">{entries.map(entry => {
        const hues = entry.offsets?.map(offset => (base + offset + 360) % 360);
        const colors = !hues ? undefined : hues.length === 1
          ? [22, 38, 54, 72, 90].map(l => "hsl(" + hues[0] + " 68% " + l + "%)")
          : hues.map(h => "hsl(" + h + " 68% 54%)");
        return render({entry, colors, dimension:title, prompt:entry.ask + (hues ? " HSL hues in degrees " + hues.join(", ") + ". Base hue " + base + "°." : entry.id === "color:duotone" ? "" : " Use a base hue of " + base + "° in HSL."),
          preview:hues && colors ? wheel(hues,base,colors) : study(entry.id,base)});
      })}</div>
    </section>)}
  </div>;
}