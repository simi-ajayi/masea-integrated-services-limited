import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import CallToAction from '../components/CallToAction';
import HeroCarousel from '../components/HeroCarousel';
import Photo from '../components/Photo';
import { colleagues } from '../data/photos';
import { services } from '../data/services';

const steps = [
  { title: 'Talk', text: 'You tell us what is not working, or what you want to build.' },
  { title: 'Agree', text: 'We set out the work, the cost and the timing before anything starts.' },
  { title: 'Deliver', text: 'We build or install it, and show you progress along the way.' },
  { title: 'Support', text: 'We stay available to fix, update and improve it.' },
];

function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Photo
          photo={colleagues}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-4/3 w-full object-cover"
        />
        <div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-5xl">
            One company for your software and the systems it runs on
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            MASEA is an IT services company based in Ado Ekiti. We build websites and business
            software, and we set up and support the networks, computers and cloud services that
            organisations depend on.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            We keep costs down without cutting corners on security or reliability.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 py-2 text-lg font-semibold text-primary underline-offset-4 hover:underline"
          >
            About MASEA
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            What we do
          </h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {services.map((service) => (
              <article key={service.path} className="flex flex-col bg-white">
                <Photo
                  photo={service.photo}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="aspect-video w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-7 sm:p-10">
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    {service.name}
                  </h3>
                  <ul className="mt-6 mb-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li key={item.title} className="flex gap-3 text-slate-700">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                        {item.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.path}
                    className="mt-auto inline-flex items-center gap-2 self-start border border-slate-400 px-6 py-3 font-semibold text-slate-900 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  >
                    View {service.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">How we work with you</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-white/30 pt-6">
                <h3 className="text-2xl font-semibold">
                  <span className="mr-3 text-[#7ab8ff]">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction title="Have a project, or a problem that needs fixing?" />
    </>
  );
}

export default Home;
