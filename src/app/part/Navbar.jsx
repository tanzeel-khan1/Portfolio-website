"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Navbar() {
  const path = usePathname();
  const [open, toggle] = useState(false);
  const dialog = useRef(null);
  return (
    <header className="mast" onKeyDown={e => { if (e.key === "Escape") toggle(false); }}>
      <div className="wrap bar">
        <Link className="brand" href="/" onClick={() => toggle(false)}><b>TK</b>Tanzeel Khan</Link>
        <nav id="links" className={open ? "expanded" : ""}>
          {Object.entries({"/":"Home","/first":"Tech stack","/project":"Projects"}).map(([href,label]) =>
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => toggle(false)}>{label}</Link>
          )}
        </nav>
        <button className="pill solid" onClick={() => { toggle(false); dialog.current.showModal(); }}>Let’s talk <ArrowUpRight size={17}/></button>
        <button className="menu" aria-controls="links" aria-expanded={open} aria-label="Menu" onClick={() => toggle(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      <dialog ref={dialog} aria-labelledby="talk" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="contact">
          <button aria-label="Close" onClick={() => dialog.current.close()}><X/></button>
          <p className="label">Contact</p>
          <h2 id="talk">Let’s <em>talk.</em></h2>
          <a href="mailto:tanzeel0680@gmail.com"><Mail/>tanzeel0680@gmail.com <ArrowUpRight/></a>
          <a href="https://www.linkedin.com/in/tanzeel-khan-60601b301/"><FaLinkedin/>LinkedIn <ArrowUpRight/></a>
          <a href="https://github.com/tanzeel-khan1"><FaGithub/>GitHub <ArrowUpRight/></a>
        </div>
      </dialog>
    </header>
  );
}
