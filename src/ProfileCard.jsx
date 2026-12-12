import { useRef } from "react";
import { safeUrl } from "./ProjectDetail";
export function ProfileCard({ profile }) {
  const ref = useRef(null);
  function reset() {
    ref.current?.style.removeProperty("--rx");
    ref.current?.style.removeProperty("--ry");
  }
  return (
    <aside
      ref={ref}
      className="identity-card"
      aria-label="Personal profile"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = e.currentTarget.getBoundingClientRect();
        ref.current.style.setProperty(
          "--rx",
          `${-((e.clientY - r.top) / r.height - 0.5) * 5}deg`,
        );
        ref.current.style.setProperty(
          "--ry",
          `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`,
        );
      }}
      onPointerLeave={reset}
    >
      <div className="identity-top">
        <span>FOUAD / DEVELOPER PROFILE</span>
        <small>GAZA, PALESTINE</small>
      </div>
      <div className="identity-photo">
        <img src={safeUrl(profile.portrait)} alt="Fouad Al-Shami" />
        <span className="identity-caption">FROM IDEA TO SYSTEM</span>
      </div>
      <div className="identity-footer">
        <div>
          <strong>{profile.name}</strong>
          <p>{profile.role}</p>
        </div>
        <a href="#inquiry" aria-label="Contact Fouad">
          Let’s talk ↗
        </a>
      </div>
      <div className="identity-signature">
        <span>COMPUTER SYSTEMS ENGINEERING</span>
        <small>FA / 2026</small>
      </div>
    </aside>
  );
}
