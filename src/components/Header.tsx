import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { site } from '../config';

const links = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Pricing', 'pricing'], ['Contact', 'contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 bg-night/95 text-pearl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-2xl text-gold">{site.name}</a>
        <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:pt-0`}>
          {links.map(([label, id]) => (
            <li key={id}><a className="hover:text-gold" href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
