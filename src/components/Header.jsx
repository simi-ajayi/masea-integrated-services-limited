import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Brand from './Brand';
import { services } from '../data/services';

const navClass = ({ isActive }) =>
  `flex h-20 items-center border-b-2 font-medium transition-colors hover:text-primary ${
    isActive ? 'border-primary text-primary' : 'border-transparent text-slate-800'
  }`;

const mobileClass = ({ isActive }) =>
  `block border-b border-slate-200 py-4 text-lg font-medium ${isActive ? 'text-primary' : 'text-slate-900'}`;

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const closeOutside = (event) => {
      if (!menuRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <div
      ref={menuRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          menuRef.current.querySelector('button').focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !menuRef.current.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-20 cursor-pointer items-center gap-1 font-medium text-slate-800 transition-colors hover:text-primary"
      >
        Services
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute top-full right-0 w-96 border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10">
          {services.map((service) => (
            <Link
              key={service.path}
              to={service.path}
              onClick={() => setOpen(false)}
              className="block px-4 py-4 transition-colors hover:bg-slate-100"
            >
              <span className="block font-semibold text-slate-900">{service.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-slate-600">{service.summary}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200 bg-white"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        <Brand onClick={close} />

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About us</NavLink>
          <ServicesMenu />
          <Link
            to="/contact"
            className="bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Contact us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="-mr-3 flex h-12 w-12 cursor-pointer items-center justify-center text-slate-900 md:hidden"
        >
          {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-white px-6 pt-2 pb-10 md:hidden"
        >
          <NavLink to="/" end onClick={close} className={mobileClass}>Home</NavLink>
          <NavLink to="/about" onClick={close} className={mobileClass}>About us</NavLink>
          {services.map((service) => (
            <NavLink key={service.path} to={service.path} onClick={close} className={mobileClass}>
              {service.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={close}
            className="mt-8 block bg-primary px-6 py-4 text-center text-lg font-semibold text-white"
          >
            Contact us
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
