"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function FlavourReveals({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const container = list.current;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-revealed");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -32px" });

    container.classList.add("has-reveals");
    container.querySelectorAll(".signature-intro, .signature-layers").forEach(
      (element) => observer.observe(element)
    );
    return () => {
      observer.disconnect();
      container.classList.remove("has-reveals");
    };
  }, []);

  return <div className="signature-flavour-list" ref={list}>{children}</div>;
}
