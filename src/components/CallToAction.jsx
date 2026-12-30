import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { contact } from '../data/contact';

function CallToAction({ title, topic }) {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/contact"
            state={{ topic }}
            className="inline-flex items-center gap-2 bg-white px-7 py-4 font-semibold text-navy transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Talk to us
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <a
            href={contact.phoneLink}
            className="inline-flex items-center gap-2 border border-white px-7 py-4 font-semibold transition-colors hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
