import { CSSProperties, PropsWithChildren } from "react";
import "./FloatingObject.css";

interface FloatingObjectProps {
  className?: string;
  delay?: number;
  duration?: number;
  amplitude?: number;
  style?: CSSProperties;
}

export default function FloatingObject({
  children,
  className = "",
  delay = 0,
  duration = 6,
  amplitude = 12,
  style,
}: PropsWithChildren<FloatingObjectProps>) {
  const finalStyle: CSSProperties = {
    ...style,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    ["--float-amp" as string]: `${amplitude}px`,
  };

  return (
    <div className={`floating-object ${className}`} style={finalStyle}>
      {children}
    </div>
  );
}
