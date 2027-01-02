"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

const bakery: [number, number] = [55.8585902, -4.2173718];
const directions = "https://www.google.com/maps/dir/?api=1&destination=537+Duke+Street+Glasgow+G31+1DL";

function LeafletMap({ muted = false }: { muted?: boolean }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = container.current;
    if (!node) return;
    let disposed = false;
    let cleanup = () => {};
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const L = await import("leaflet");
      if (disposed) return;

      const map = L.map(node, { scrollWheelZoom: false, dragging: false, zoomControl: false }).setView(bakery, 16);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      L.control.zoom({ position: "topright" }).addTo(map);
      let label: HTMLElement;
      if (muted) {
        label = document.createElement("span");
        label.className = "bakery-map-label";
        label.innerHTML = "<strong>Àkàrà Bakery</strong>537 Duke Street";
      } else {
        const logo = document.createElement("img");
        logo.src = "/Video/About/wordmark-white.webp";
        logo.alt = "Akara Bakery";
        logo.width = 66;
        logo.height = 44;
        label = logo;
      }
      L.marker(bakery, {
        icon: L.divIcon({ className: "bakery-map-pin", iconSize: [32, 32], iconAnchor: [16, 32] }),
        title: "Akara Bakery",
        interactive: false,
      }).addTo(map).bindTooltip(label, { permanent: true, direction: muted ? "right" : "bottom", offset: muted ? [18, -18] : [0, 4], opacity: 1 });
      const resize = new ResizeObserver(() => map.invalidateSize({ animate: false }));
      resize.observe(node);
      cleanup = () => {
        resize.disconnect();
        map.remove();
      };
    }, { rootMargin: "400px" });
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup();
    };
  }, [muted]);

  return (
    <div className={`story-map bakery-map${muted ? " bakery-map-muted" : ""}`}>
      <div ref={container} role="region" aria-label="Akara Bakery at 537 Duke Street, Glasgow" />
      <a className="bakery-map-link" href={directions}>Open in Google Maps</a>
    </div>
  );
}

// The muted version uses the same cream-toned map at every width.
export default function BakeryMap({ muted = false }: { muted?: boolean }) {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (muted) return <LeafletMap muted />;
  if (desktop === null) return <div className="story-map" />;
  if (!desktop) return <LeafletMap />;
  return <iframe className="story-map" title="Map showing Akara Bakery at 537 Duke Street, Glasgow" src="https://maps.google.com/maps?q=Akara%20Bakery%20537%20Duke%20Street%20Glasgow%20G31%201DL&z=16&output=embed" width="1440" height="480" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />;
}
