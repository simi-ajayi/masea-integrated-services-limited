import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import software1000 from '../assets/hero/software-1000.webp';
import software2000 from '../assets/hero/software-2000.webp';
import network1000 from '../assets/hero/network-1000.webp';
import network2000 from '../assets/hero/network-2000.webp';
import support1000 from '../assets/hero/support-1000.webp';
import support2000 from '../assets/hero/support-2000.webp';
import advice1000 from '../assets/hero/advice-1000.webp';
import advice2000 from '../assets/hero/advice-2000.webp';

const slides = [
  {
    tab: 'Software & Web',
    title: 'Websites and business software built for the way you work',
    text: 'Company websites, custom software, mobile apps and online stores.',
    link: '/services/software-web',
    small: software1000,
    large: software2000,
    position: '35% 30%',
    // Zoomed from the left to crop clutter off the right edge of the desk.
    zoom: 'scale(1.16)',
  },
  {
    tab: 'Networks & Cloud',
    title: 'Networks and cloud systems you can depend on',
    text: 'Office networks, cloud services and backups, planned, installed and maintained.',
    link: '/services/it-support',
    small: network1000,
    large: network2000,
    position: '50% 50%',
  },
  {
    tab: 'IT Support',
    title: 'IT support that keeps your people working',
    text: 'Help for your staff on site or remotely, and equipment that is properly looked after.',
    link: '/services/it-support',
    small: support1000,
    large: support2000,
    position: '70% 40%',
  },
  {
    tab: 'IT Advice',
    title: 'Clear advice before you spend on technology',
    text: 'Tell us the problem. We will recommend what to buy, build or fix.',
    link: '/about',
    small: advice1000,
    large: advice2000,
    position: '50% 40%',
  },
];

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [firstLoaded, setFirstLoaded] = useState(false);
  const slide = slides[current];

  const choose = (index) => {
    setCurrent(index);
    setPlaying(false);
  };

  return (
    <section
      aria-label="What we do"
      className="hero relative isolate flex flex-col overflow-hidden bg-[#001a35] text-white h-[calc(100svh-5.5rem)] min-h-[600px] max-h-[860px]"
    >
      {/* The first photo loads on its own; the rest follow once it is on screen. */}
      {slides.map((item, index) =>
        (index === 0 || firstLoaded) && (
          <img
            key={item.tab}
            src={item.large}
            srcSet={`${item.small} 1000w, ${item.large} 2000w`}
            sizes="100vw"
            alt=""
            fetchPriority={index === 0 ? 'high' : 'low'}
            onLoad={index === 0 ? () => setFirstLoaded(true) : undefined}
            style={{ objectPosition: item.position, transform: item.zoom, transformOrigin: 'left center' }}
            className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#001a35] from-30% via-[#001a35]/80 via-55% to-[#001a35]/10 md:bg-linear-to-r md:from-15% md:via-[#001a35]/75 md:via-50%" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-[#001a35] to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-end px-6 pb-8 sm:px-8 md:items-center md:pb-0">
        <div key={current} className="hero-copy max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-balance">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg sm:text-xl leading-relaxed text-slate-200">
            {slide.text}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary px-7 py-4 font-semibold text-white no-underline transition-colors hover:bg-[#0052a3]"
            >
              Talk to us
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to={slide.link}
              className="inline-flex items-center border border-white/60 px-7 py-4 font-semibold text-white no-underline transition-colors hover:bg-white hover:text-[#001a35]"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-start gap-4 px-6 pb-6 sm:px-8 sm:pb-8">
        <div className="grid flex-1 grid-cols-4 gap-3 sm:gap-6">
          {slides.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => choose(index)}
              aria-label={`Show ${item.tab}`}
              aria-current={index === current ? 'true' : undefined}
              className={`cursor-pointer py-3 text-left transition-colors hover:text-white ${
                index === current ? 'text-white' : 'text-slate-300'
              }`}
            >
              <span className="block h-0.5 overflow-hidden bg-white/30">
                {index === current && (
                  <span
                    className={`block h-full origin-left bg-white ${playing ? 'hero-progress' : ''}`}
                    onAnimationEnd={() => setCurrent((current + 1) % slides.length)}
                  />
                )}
              </span>
              <span className="mt-3 hidden font-medium md:block">{item.tab}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause slides' : 'Play slides'}
          className="-mt-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-slate-200 hover:text-white md:mt-3"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
      </div>
    </section>
  );
}

export default HeroCarousel;
