import {
  CSSProperties,
  MouseEvent,
  PropsWithChildren,
  useRef,
} from "react";
import "./MagneticButton.css";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light";
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  href,
  onClick,
  variant = "dark",
  ariaLabel,
  children,
  className = "",
  style,
  target,
  rel,
}: PropsWithChildren<MagneticButtonProps>) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.setProperty("--mx", `${dx * 0.2}px`);
    el.style.setProperty("--my", `${dy * 0.3}px`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", `0px`);
    el.style.setProperty("--my", `0px`);
  };

  const classes = `magnetic-button magnetic-button--${variant} ${className}`;
  const sharedProps = {
    className: classes,
    style,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        {...sharedProps}
      >
        <span className="magnetic-button-inner">{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      {...sharedProps}
    >
      <span className="magnetic-button-inner">{children}</span>
    </button>
  );
}
