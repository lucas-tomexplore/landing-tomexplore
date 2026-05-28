import { CSSProperties, ReactNode } from "react";
import "./PhoneMockup.css";

interface PhoneMockupProps {
  className?: string;
  style?: CSSProperties;
  label?: string;
  tone?: "neutral" | "light";
  children?: ReactNode;
}

export default function PhoneMockup({
  className = "",
  style,
  label,
  tone = "light",
  children,
}: PhoneMockupProps) {
  return (
    <div className={`phone-mockup ${className}`} style={style}>
      <div className="phone-mockup-frame">
        <div className="phone-mockup-bezel">
          <div className={`phone-mockup-screen phone-mockup-screen--${tone}`}>
            {children}
            {!children && label && (
              <span className="phone-mockup-placeholder-label">{label}</span>
            )}
          </div>
          <div className="phone-mockup-island" />
        </div>
      </div>
    </div>
  );
}
