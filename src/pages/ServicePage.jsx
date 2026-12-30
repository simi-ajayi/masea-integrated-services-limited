import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CallToAction from '../components/CallToAction';
import PageHero from '../components/PageHero';
import { services } from '../data/services';

function ServicePage({ service }) {
  const others = services.filter((other) => other !== service);

  return (
    <>
      <PageHero title={service.name} text={service.summary} photo={service.photo} position={service.position} />

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
        <p className="max-w-4xl text-2xl leading-snug font-medium tracking-tight text-pretty text-slate-900 sm:text-3xl">
          {service.intro}
        </p>
        <ul className="mt-16 grid gap-x-12 sm:grid-cols-2">
          {service.items.map((item) => (
            <li key={item.title} className="flex gap-6 border-t border-slate-300 py-8">
              <item.icon className="h-9 w-9 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">{item.title}</h2>
                <p className="mt-2 text-lg leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-slate-100">
        {others.map((other) => (
          <Link
            key={other.path}
            to={other.path}
            className="group mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-12 sm:px-8"
          >
            <span>
              <span className="block text-slate-600">We also offer</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight text-slate-900 group-hover:text-primary sm:text-3xl">
                {other.name}
              </span>
            </span>
            <ArrowRight
              className="h-8 w-8 shrink-0 text-primary transition-transform group-hover:translate-x-2"
              aria-hidden="true"
            />
          </Link>
        ))}
      </section>

      <CallToAction title={service.cta} topic={service.name} />
    </>
  );
}

export default ServicePage;
