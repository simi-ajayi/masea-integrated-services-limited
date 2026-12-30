import { useState } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { contact, isOpen } from '../data/contact';
import network1000 from '../assets/hero/network-1000.webp';
import network2000 from '../assets/hero/network-2000.webp';

const linkClass = 'font-semibold text-slate-900 underline-offset-4 hover:text-primary hover:underline';

function Detail({ icon, title, children }) {
  const Icon = icon;
  return (
    <div className="flex gap-5 border-t border-slate-300 py-6">
      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="mb-1 text-slate-600">{title}</h3>
        <div className="text-lg leading-relaxed text-slate-900">{children}</div>
      </div>
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on screen to select.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-base text-slate-600 hover:text-primary"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

function Contact() {
  const [open] = useState(() => isOpen());

  return (
    <div className="w-full bg-slate-50">
      <section className="relative isolate overflow-hidden bg-[#001a35] text-white">
        <img
          src={network2000}
          srcSet={`${network1000} 1000w, ${network2000} 2000w`}
          sizes="100vw"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#001a35] from-20% to-[#001a35]/40" />
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-16 sm:px-8 sm:pt-24 lg:pb-48">
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Tell us what you need
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-200 sm:text-xl">
            A new website, a network that keeps dropping, or a problem you cannot
            name yet. Start here.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="relative -mx-6 bg-white px-6 py-10 shadow-xl shadow-slate-900/10 sm:mx-0 sm:mt-12 sm:p-12 lg:order-2 lg:col-span-7 lg:-mt-32 lg:self-start">
          <ContactForm />
        </div>

        <div className="lg:order-1 lg:col-span-5 lg:pt-16">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Prefer to talk directly?
          </h2>
          <Detail icon={Phone} title="Phone">
            <a href={contact.phoneLink} className={linkClass}>{contact.phone}</a>
          </Detail>
          <Detail icon={Mail} title="Email">
            <span className="flex flex-wrap items-center gap-x-4">
              <a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a>
              <CopyEmail />
            </span>
          </Detail>
          <Detail icon={Clock} title="Office hours">
            <p className={`font-semibold ${open ? 'text-green-700' : 'text-slate-900'}`}>
              {open ? 'Open now' : 'Closed now'}
            </p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 text-base text-slate-700">
              <dt>Monday to Friday</dt>
              <dd>8 am to 6 pm</dd>
              <dt>Saturday</dt>
              <dd>9 am to 2 pm</dd>
            </dl>
          </Detail>
          <Detail icon={MapPin} title="Office">
            <p>{contact.address}</p>
            <a
              href={contact.mapLink}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block py-1 text-base font-semibold text-primary underline-offset-4 hover:underline"
            >
              Get directions
            </a>
          </Detail>
        </div>
      </section>
    </div>
  );
}

export default Contact;
