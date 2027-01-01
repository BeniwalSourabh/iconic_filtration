"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Box, ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, Image as ImageIcon } from "lucide-react";

export type EquipmentModelKind = "skid" | "membrane" | "housing" | "pump" | "ultrafiltration";

type Props = {
  kind: EquipmentModelKind;
  image: { src: string; alt: string };
  title: string;
  initialMode?: "photo" | "model";
};

export function IndustrialModel({ kind, image, title, initialMode = "photo" }: Props) {
  const [mode, setMode] = useState(initialMode);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const frame = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const controls = useRef<{ rotate: (angle: number) => void; zoom: (factor: number) => void; reset: () => void } | null>(null);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== "model" || !visible || !canvasHost.current) return;
    let disposed = false;
    let clean: (() => void) | undefined;
    const host = canvasHost.current;
    setStatus("loading");
    import("./industrial-scene").then(({ mountIndustrialScene }) => {
      if (disposed) return;
      try {
        const scene = mountIndustrialScene(host, kind, () => {
          if (!disposed) setStatus("unavailable");
        });
        controls.current = scene;
        clean = scene.dispose;
        setStatus("ready");
      } catch {
        setStatus("unavailable");
      }
    }).catch(() => {
      if (!disposed) setStatus("unavailable");
    });
    return () => {
      disposed = true;
      controls.current = null;
      clean?.();
    };
  }, [kind, mode, visible]);

  return (
    <div className="industrial-viewer" ref={frame}>
      <div className="industrial-viewer-head">
        <span><Box size={16} /> {title}</span>
        <div className="industrial-viewer-tabs" role="group" aria-label="Product visual mode">
          <button type="button" aria-pressed={mode === "photo"} onClick={() => setMode("photo")}><ImageIcon size={15} /> Photo</button>
          <button type="button" aria-pressed={mode === "model"} onClick={() => setMode("model")}><Box size={15} /> 3D</button>
        </div>
      </div>
      <div className="industrial-viewer-stage">
        {(mode === "photo" || status !== "ready") && <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 650px" className="industrial-viewer-photo" />}
        {mode === "model" && <div className="industrial-canvas" ref={canvasHost} aria-label={title + " interactive illustrative model"} style={{ visibility: status === "ready" ? "visible" : "hidden" }} />}
        {mode === "model" && status === "loading" && <div className="industrial-viewer-message" role="status">Loading 3D preview…</div>}
        {mode === "model" && status === "unavailable" && <div className="industrial-viewer-message" role="status">3D preview unavailable on this device. Showing product photography.</div>}
      </div>
      {mode === "model" && status === "ready" && <div className="industrial-viewer-controls" role="group" aria-label="3D view controls">
          <button aria-label="Rotate left" title="Rotate left" onClick={() => controls.current?.rotate(-Math.PI / 6)}><ChevronLeft size={19} /></button>
          <button aria-label="Rotate right" title="Rotate right" onClick={() => controls.current?.rotate(Math.PI / 6)}><ChevronRight size={19} /></button>
          <button aria-label="Zoom out" title="Zoom out" onClick={() => controls.current?.zoom(1.18)}><Minus size={18} /></button>
          <button aria-label="Zoom in" title="Zoom in" onClick={() => controls.current?.zoom(0.85)}><Plus size={18} /></button>
          <button aria-label="Reset view" title="Reset view" onClick={() => controls.current?.reset()}><RotateCcw size={16} /></button>
      </div>}
      <div className="industrial-viewer-footer">
        {mode === "model" ? "Illustrative 3D model · Not to scale or a manufacturer CAD drawing" : "Product and application photography"}
        {mode === "model" && status === "ready" && <span>Drag to rotate</span>}
      </div>
    </div>
  );
}
