import { useCallback, useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

type Props = {
  origin: RefObject<HTMLDivElement | null>;
  title: string;
  aspect?: number;
  image: ReactNode;
  children: ReactNode;
  onClose: () => void;
};

export function DesignView({origin,title,image,children,onClose,aspect}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const expanded = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  const animateImage = useCallback((reverse: boolean) => {
    if (!origin.current || !expanded.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = expanded.current;
    target.getAnimations().forEach(animation => animation.cancel());
    const from = origin.current.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!to.width || !to.height) return;
    const transform = "translate(" + (from.left-to.left) + "px," + (from.top-to.top) +
      "px) scale(" + from.width/to.width + "," + from.height/to.height + ")";
    return target.animate([{transform}, {transform:"none"}], {
      duration: reverse ? 240 : 430, direction: reverse ? "reverse" : "normal",
      easing: reverse ? "cubic-bezier(.2,.8,.25,1)" : "cubic-bezier(.18,.84,.24,1)", fill:"both",
    });
  }, [origin]);

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    node.scrollTop = 0;
    animateImage(false);
    return () => node.close();
  }, [animateImage]);

  function close() {
    if (closing.current) return;
    closing.current = true;
    dialog.current?.classList.add("leaving");
    const animation = animateImage(true);
    if (animation) animation.onfinish = onClose;
    else onClose();
  }

  return createPortal(
    <dialog ref={dialog} className="design-view" aria-label={title}
      onCancel={event => {event.preventDefault(); close();}}
      onClick={event => {if(event.target === event.currentTarget) close();}}>
      <button type="button" className="view-close" aria-label="Close design" onClick={close}>×</button>
      <div className="view-image" style={aspect ? {maxWidth:"max(460px, " + (86*aspect) + "dvh)"} : undefined} ref={expanded}>{image}</div>
      <div className="view-info">
        <h2>{title}</h2>
        {children}
      </div>
    </dialog>,document.body
  );
}