function UpdateInProgress() {
  return (
    <div className="min-h-dvh flex flex-col justify-between bg-[#00264d] text-white">
      <header className="px-6 pt-8 sm:px-12 sm:pt-12">
        <p className="text-sm sm:text-base font-semibold">MASEA INTEGRATED SERVICES LIMITED</p>
      </header>

      <main className="py-12">
        <div className="px-6 sm:px-12">
          <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-balance">
            Our website is being updated
          </h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-blue-100">
            The new site is on its way. For water, environmental and electrical
            engineering enquiries, please contact us directly.
          </p>
        </div>

        {/* A water wave that turns into an electrical pulse: the two sides of the business */}
        <svg
          className="mt-12 block w-full h-20 sm:h-32"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
              <stop offset="0.45" stopColor="#4da6ff" />
              <stop offset="0.6" stopColor="#ffc933" />
            </linearGradient>
          </defs>
          <path
            d="M0 60 Q50 10 100 60 T200 60 T300 60 T400 60 T500 60 T600 60 H700 L725 20 L765 108 L800 8 L835 84 L855 60 H1200"
            stroke="url(#line)"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </main>

      <footer className="px-6 pb-8 sm:px-12 sm:pb-12">
        <address className="not-italic flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-12 text-base text-blue-100">
          <a className="py-1 text-white underline underline-offset-4 hover:text-[#ffc933]" href="mailto:info@masea.com.ng">
            info@masea.com.ng
          </a>
          <a className="py-1 text-white underline underline-offset-4 hover:text-[#ffc933]" href="tel:+2348034120108">
            0803 412 0108
          </a>
          <span className="py-1 max-w-md">
            Plot 9/10, Road 10 Olaolu Ajayi Close, GRA 3rd Extension, Ado Ekiti, Ekiti State
          </span>
        </address>
      </footer>
    </div>
  );
}

export default UpdateInProgress;
