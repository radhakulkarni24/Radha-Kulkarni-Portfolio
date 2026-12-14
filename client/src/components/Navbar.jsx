import React from "react";
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
const links = [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar"><a className="brand" href="#home">RK<span>.</span></a><button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button><nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <span>↗</span></a></nav></header>;
}
