"use client";

import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

type LinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type MagneticButtonProps = LinkProps | ButtonProps;

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    const target = ref.current;
    if (reducedMotion || event.pointerType !== "mouse" || !target) return;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
    void loadGsap().then(({ gsap }) => {
      if (ref.current !== target) return;
      gsap.to(target, { x, y, duration: 0.25, ease: "power2.out", overwrite: "auto" });
    });
  };

  const handleLeave = () => {
    const target = ref.current;
    if (reducedMotion || !target) return;
    void loadGsap().then(({ gsap }) => {
      if (ref.current !== target) return;
      gsap.to(target, { x: 0, y: 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    });
  };

  const sharedClasses = `pressable inline-flex items-center justify-center gap-2 min-h-[44px] ${className}`;

  if (typeof props.href === "string") {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        {...anchorProps}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={sharedClasses}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      {...buttonProps}
      type={buttonProps.type ?? "button"}
      ref={ref as React.RefObject<HTMLButtonElement>}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={sharedClasses}
    >
      {children}
    </button>
  );
}
