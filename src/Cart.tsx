import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Pick = { id: string; name: string; group: string; prompt: string; colors?: string[] };
const storageKey = "design-catalog-01-cart";
const Cart = createContext<{ items: Pick[]; toggle: (item: Pick) => void } | null>(null);

function loadCart(): Pick[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(data) ? data.filter(item => item &&
      [item.id, item.name, item.group, item.prompt].every(field => typeof field === "string") &&
      (!item.colors || (Array.isArray(item.colors) && item.colors.every((c: unknown) => typeof c === "string")))) : [];
  } catch { return []; }
}

export function CartProvider({children}: {children: ReactNode}) {
  const [items,setItems] = useState(loadCart);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* Session only */ }
  },[items]);
  function toggle(item: Pick) {
    setItems(current => current.some(i => i.id === item.id)
      ? current.filter(i => i.id !== item.id) : [...current,item]);
  }
  return <Cart.Provider value={{items,toggle}}>{children}</Cart.Provider>;
}

function CartIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 3h3l3 13h11l3-10H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>
  </svg>;
}

export function CartPick({item,swatch}: {item: Pick; swatch?: string}) {
  const {items,toggle} = useContext(Cart)!;
  const added = items.some(i => i.id === item.id);
  const label = (added ? "Remove from cart · " : "Add to cart · ") + item.name;
  return <button type="button" className={swatch ? "cart-swatch" : "cart-pick"}
    style={swatch ? {background:swatch} : undefined}
    title={label} aria-label={label} aria-pressed={added}
    onKeyDown={e => e.stopPropagation()}
    onClick={e => {e.stopPropagation(); toggle(item);}}>
    {added ? "✓" : "+"}
  </button>;
}

function CopyButton({text,copy,children}: {text:string; copy:(s:string)=>Promise<boolean>; children:ReactNode}) {
  const [status,setStatus] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  return <button type="button" aria-live="polite" onClick={async () => {
    setStatus(await copy(text) ? "Copied ✓" : "Select text to copy");
    clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setStatus(""),1800);
  }}>{status || children}</button>;
}

export function DesignCart({copy}: {copy:(s:string)=>Promise<boolean>}) {
  const {items,toggle} = useContext(Cart)!;
  const dialog = useRef<HTMLDialogElement>(null);
  const [checkout,setCheckout] = useState(false);
  const prompts = items.map(i => i.prompt).join("\n\n");
  return <>
    <button type="button" className="cart-toggle" aria-haspopup="dialog" onClick={() => {
      setCheckout(false);
      dialog.current?.showModal();
      dialog.current?.scrollTo(0,0);
    }}><CartIcon/> Cart <strong aria-live="polite">{items.length}</strong></button>
    <dialog ref={dialog} className="design-cart" aria-labelledby="cart-title"
      onClick={e => {if (e.target === e.currentTarget) dialog.current?.close();}}>
      <div>
        <header><h2 id="cart-title">{checkout ? "Your prompts" : "Design cart"} · {items.length}</h2>
          <button type="button" aria-label="Close cart" onClick={() => dialog.current?.close()}>×</button>
        </header>
        {!items.length && <p>Use + on a card or a color swatch to add it here.</p>}
        {items.map(item => <article key={item.id}>
          <div className="pick-row">
            <div><small>{item.group}</small><h3>{item.name}</h3></div>
            {item.colors && <div className="pick-colors">{item.colors.map(c => <span key={c} style={{background:c}} title={c}/>)}</div>}
          </div>
          <p>{item.prompt}</p>
          {checkout ? <CopyButton copy={copy} text={item.prompt}>Copy prompt</CopyButton>
            : <button type="button" onClick={() => toggle(item)}>Remove</button>}
        </article>)}
        <footer>
          <button type="button" onClick={() => checkout ? setCheckout(false) : dialog.current?.close()}>{checkout ? "Edit cart" : "Keep browsing"}</button>
          {items.length > 0 && (checkout ? <CopyButton copy={copy} text={prompts}>Copy all prompts</CopyButton>
            : <button type="button" onClick={() => {setCheckout(true); dialog.current?.scrollTo(0,0);}}>Checkout →</button>)}
        </footer>
      </div>
    </dialog>
  </>;
}