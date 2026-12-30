import CallToAction from '../components/CallToAction';
import PageHero from '../components/PageHero';
import Photo from '../components/Photo';
import { advice, boardroom } from '../data/photos';

const values = [
  { title: 'Excellence', text: 'We hold every project to a high standard, whatever its size.' },
  { title: 'Innovation', text: 'We use current technology to solve practical business problems.' },
  { title: 'Reliability', text: 'We build and maintain systems people can depend on, and we stay available after the work is done.' },
  { title: 'Integrity', text: 'We are honest about what you need, what it costs and what we can do.' },
];

function About() {
  return (
    <>
      <PageHero
        title="About MASEA Integrated Services Limited"
        text="An IT services company based in Ado Ekiti, working with organisations across Nigeria."
        photo={boardroom}
        position="70% 30%"
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Who we are</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
            <p>
              We help organisations choose, build and look after the technology they rely on every day.
            </p>
            <p>
              Our work covers two areas: software and web development, and IT support and networking.
              Having both in one place means the people who build your systems also understand what
              they run on.
            </p>
            <p>
              We are committed to quality work at a fair cost, without cutting corners on security
              or reliability.
            </p>
          </div>
        </div>
        <Photo
          photo={advice}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-4/3 w-full object-cover"
        />
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-2xl font-semibold text-[#7ab8ff]">Our mission</h2>
            <p className="mt-4 text-xl leading-relaxed sm:text-2xl">
              To provide dependable, cost-effective IT services that solve real problems for our
              clients and help their organisations work better.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[#7ab8ff]">Our vision</h2>
            <p className="mt-4 text-xl leading-relaxed sm:text-2xl">
              To be a leading IT services company in Africa, recognised for excellence, innovation
              and integrity.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:col-span-4 lg:text-5xl">
          Our values
        </h2>
        <dl className="lg:col-span-8">
          {values.map((value) => (
            <div key={value.title} className="grid gap-2 border-t border-slate-300 py-7 sm:grid-cols-3 sm:gap-8">
              <dt className="text-xl font-semibold text-slate-900">{value.title}</dt>
              <dd className="text-lg leading-relaxed text-slate-600 sm:col-span-2">{value.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CallToAction title="Tell us what your organisation needs" />
    </>
  );
}

export default About;
