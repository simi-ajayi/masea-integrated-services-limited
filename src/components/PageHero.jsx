import Photo from './Photo';

function PageHero({ title, text, photo, position = 'center', className = 'lg:pb-28' }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Photo
        photo={photo}
        eager
        style={{ objectPosition: position }}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-navy/75 md:bg-transparent md:bg-linear-to-r md:from-navy md:from-20% md:via-navy/80 md:via-55% md:to-navy/20" />
      <div className={`mx-auto max-w-7xl px-6 pt-16 pb-16 sm:px-8 sm:pt-24 ${className}`}>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">{text}</p>
      </div>
    </section>
  );
}

export default PageHero;
