"use client";

import { useEffect, useRef, useState } from "react";
import {LiquidTabs} from "./liquid-tabs";
import Link from "next/link";
import { ProductVisual } from "./product-visual";
import type { ProductVisual as Visual } from "./product-utils";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, House } from "lucide-react";

type NavLink = { label: string; href: string };
type MenuProduct = { name: string; slug: string; image: Visual };

export function IndustrialNav({ links, products }: { links: NavLink[]; products: MenuProduct[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    function close(event: MouseEvent) { if (!nav.current?.contains(event.target as Node)) setOpen(false); }
    function key(event: KeyboardEvent) { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } }
    document.addEventListener("click", close);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", key); };
  }, [open]);
  return <nav className="b2-menu industrial-nav" ref={nav} aria-label="Primary navigation">
    <LiquidTabs/>
    <Link href="/" data-liquid="/" aria-label="Home" aria-current={path==="/"?"page":undefined}><House size={17}/></Link>
    {links.map(link => {
      const active = link.href === "/" ? path === "/" : path === link.href || path.startsWith(link.href + "/");
      return link.href === "/products" ? (
        <div className="industrial-menu-item" key={link.href}>
          <button type="button" ref={toggle} data-liquid="/products" className={active ? "industrial-nav-active" : ""} aria-expanded={open} aria-controls="industrial-mega-menu" onClick={() => setOpen(v => !v)}>Products <ChevronDown size={15}/></button>
          {open && <div className="industrial-mega-menu" id="industrial-mega-menu">
            <div className="industrial-mega-title"><strong>Product catalogue</strong><Link href="/products" onClick={() => setOpen(false)}>View all <ArrowRight size={15}/></Link></div>
            <div className="industrial-mega-grid">
              {products.map(product => <Link key={product.slug} href={`/products/${product.slug}`} onClick={() => setOpen(false)}>
                <div className="industrial-mega-image"><ProductVisual image={product.image} sizes="90px" compact/></div>
                <strong>{product.name}</strong><ArrowRight size={15}/>
              </Link>)}
            </div>
          </div>}
        </div>
      ) : <Link key={link.href} data-liquid={link.href} href={link.href} className={active ? "industrial-nav-active" : ""} aria-current={active ? "page" : undefined}>{link.label}</Link>;
    })}
  </nav>;
}
