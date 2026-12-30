import { Link } from 'react-router-dom';
import Brand from './Brand';
import { contact } from '../data/contact';
import { services } from '../data/services';

const linkClass = 'inline-block py-1.5 text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline';

function LinkList({ title, links }) {
  return (
    <div>
      <h2 className="mb-3 font-semibold">{title}</h2>
      <ul>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className={linkClass}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_0.7fr_1.4fr]">
        <div>
          <Brand light />
          <p className="mt-5 max-w-xs leading-relaxed text-slate-300">
            Software, websites, networks and IT support for organisations in Nigeria.
          </p>
        </div>
        <LinkList title="Services" links={services.map(({ path, name }) => ({ to: path, label: name }))} />
        <LinkList
          title="Company"
          links={[
            { to: '/', label: 'Home' },
            { to: '/about', label: 'About us' },
            { to: '/contact', label: 'Contact us' },
          ]}
        />
        <div>
          <h2 className="mb-3 font-semibold">Contact</h2>
          <a href={contact.phoneLink} className={linkClass}>{contact.phone}</a>
          <br />
          <a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a>
          <p className="mt-1.5 max-w-xs leading-relaxed text-slate-300">{contact.address}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-6 text-sm text-slate-300 sm:px-8">
          &copy; {new Date().getFullYear()} MASEA INTEGRATED SERVICES LIMITED. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
